import { useEffect, useRef } from "react";
import * as THREE from "three";
import { createGalaxyScene, updateGalaxyUniforms, updateGalaxyOpacity, updateGalaxyScatter, disposeGalaxyScene, GalaxySceneObjects } from "@/engine/ParticleShader";
import { setupCamera, handleResize, updateCameraUniform } from "@/engine/CameraController";
import { GALAXY_CONFIG } from "@/utils/constants";

import type { CameraSetup } from "@/engine/CameraController";

interface GalaxyCanvasProps {
  loading: boolean;
  transitionPhase: "idle" | "expanding" | "complete";
  viewMode: "galaxy" | "starsystem";
  onViewModeChange: (mode: "galaxy" | "starsystem") => void;
  onSelectStar: (name: string | null) => void;
  onCameraReady?: (camera: CameraSetup) => void;
  onRotationUpdate?: (rotation: number) => void;
  slowRotation?: boolean;
  zoomToStarId: string | null;
  onZoomComplete: () => void;
  /** Called when galaxy is invisible enough to switch to starsystem */
  onGalaxyHidden?: () => void;
  /** Trigger reverse warp (galaxy → idle red-dot) */
  reverseWarping: boolean;
  /** Called when reverse warp finishes */
  onReverseComplete?: () => void;
  /** Called when forward warp (expand + entry) completes */
  onWarpComplete?: () => void;
}

export default function GalaxyCanvas({
  loading,
  transitionPhase,
  viewMode,
  onViewModeChange,
  onSelectStar,
  onCameraReady,
  onRotationUpdate,
  slowRotation = false,
  zoomToStarId,
  onZoomComplete,
  onGalaxyHidden,
  reverseWarping = false,
  onReverseComplete,
  onWarpComplete,
}: GalaxyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const slowRotationRef = useRef(slowRotation);
  slowRotationRef.current = slowRotation;

  const sceneRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: ReturnType<typeof setupCamera>;
    galaxy: GalaxySceneObjects | null;
    animationId: number;
    entryProgress: number;
    isPlayingEntry: boolean;
    expandProgress: number;
    isPlayingExpand: boolean;
    currentSpeedMultiplier: number;
    currentAutoRotateSpeed: number;
    fadeInProgress: number;
    isFadingIn: boolean;
    // Galaxy opacity for crossfade (0=invisible, 1=fully visible)
    galaxyOpacity: number;
    targetGalaxyOpacity: number;
    // Background stars opacity
    bgStarOpacity: number;
    targetBgStarOpacity: number;
    // Fake zoom: just fade
    isFadingToStar: boolean;
    isFadingBack: boolean;
    hiddenNotified: boolean;
    // Scatter animation
    currentScatter: number;
    targetScatter: number;
    // Reverse warp (galaxy → idle)
    isReversingWarp: boolean;
    reverseProgress: number;
    reverseStartEntry: number;
    // Default controls state
    defaultMinDist: number;
    defaultMaxDist: number;
  } | null>(null);

  const transitionPhaseRef = useRef(transitionPhase);
  const loadingRef = useRef(loading);
  loadingRef.current = loading;
  const clockRef = useRef<THREE.Clock | null>(null);
  const warpCompleteCalledRef = useRef(false);

  useEffect(() => {
    const prev = transitionPhaseRef.current;
    transitionPhaseRef.current = transitionPhase;

    if (prev === "idle" && transitionPhase === "expanding" && sceneRef.current) {
      sceneRef.current.isPlayingExpand = true;
      sceneRef.current.expandProgress = 0;
      sceneRef.current.isPlayingEntry = true;
      // Reset entryProgress so warp starts from contracted state
      sceneRef.current.entryProgress = 0.002;
      sceneRef.current.targetGalaxyOpacity = 1;
      sceneRef.current.targetBgStarOpacity = 1;
      warpCompleteCalledRef.current = false;
    }

    if (prev === "expanding" && transitionPhase === "complete" && sceneRef.current) {
      // Entry animation handles particle spread continuously to 1.0 — no separate fadeIn needed
      sceneRef.current.isFadingIn = false;
    }
  }, [transitionPhase]);



  // ── Fake zoom: fade galaxy out / in without camera movement ──
  useEffect(() => {
    const state = sceneRef.current;
    if (!state?.galaxy) return;

    // Clicked a star → scatter particles out explosively, then fade
    if (zoomToStarId) {
      // Disable user controls temporarily
      state.camera.controls.enabled = false;
      state.camera.controls.autoRotate = false;
      state.isFadingToStar = true;
      state.isFadingBack = false;
      state.hiddenNotified = false;
      // Start scatter immediately — explosive burst
      state.targetScatter = 1;
      state.currentScatter = 0; // reset to 0 for clean start
      // Trigger subtle flash overlay (much weaker to avoid halo residue)
      if (flashRef.current) {
        flashRef.current.style.opacity = '0.2';
        flashRef.current.style.transition = 'opacity 0.0s';
        requestAnimationFrame(() => {
          if (flashRef.current) {
            flashRef.current.style.transition = 'opacity 0.4s ease-out';
            flashRef.current.style.opacity = '0';
          }
        });
      }
      // Let scatter develop further before fading galaxy particles,
      // but KEEP background star curtain fully visible as the star system backdrop
      setTimeout(() => {
        if (sceneRef.current) {
          sceneRef.current.targetGalaxyOpacity = 0;
          sceneRef.current.targetBgStarOpacity = 1.0; // keep star curtain fully visible
        }
      }, 800);
      return;
    }

    // zoomToStarId went from something → null: reverse scatter and fade back in
    if (state.isFadingToStar) {
      state.isFadingToStar = false;
      state.isFadingBack = true;
      state.targetGalaxyOpacity = 1;
      state.targetBgStarOpacity = 1;
      state.targetScatter = 0;
      // Re-enable drag immediately — don't wait for scatter finish
      state.camera.controls.enabled = true;
      state.camera.controls.autoRotate = true;
      state.camera.controls.minDistance = state.defaultMinDist;
      state.camera.controls.maxDistance = state.defaultMaxDist;
    }
  }, [zoomToStarId]);

  // ── Reverse warp: galaxy contracts back to the red-dot idle state ──
  useEffect(() => {
    if (!reverseWarping) return;
    const state = sceneRef.current;
    if (!state?.galaxy) return;

    // Disable controls, cancel any ongoing star-zoom
    state.camera.controls.enabled = false;
    state.camera.controls.autoRotate = false;
    state.isFadingToStar = false;
    state.isFadingBack = false;
    state.targetGalaxyOpacity = 1;
    state.targetBgStarOpacity = 1;
    state.targetScatter = 0;
    state.currentScatter = 0;

    // Start reverse warp
    state.isReversingWarp = true;
    state.reverseProgress = 0;
    state.reverseStartEntry = state.entryProgress;
  }, [reverseWarping]);

  // Initialize Three.js
  useEffect(() => {
    if (!containerRef.current) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x080404, 1);
    // Ensure pointer events work in embedded preview (iframe/webview)
    renderer.domElement.style.touchAction = "none";
    containerRef.current.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = setupCamera(renderer);
    const galaxy = createGalaxyScene(scene);

    const clock = new THREE.Clock();
    clockRef.current = clock;

    const tiltAngle = Math.PI / 2 - 0.44;
    const overviewDist = 14;

    const state = {
      renderer,
      scene,
      camera,
      galaxy,
      animationId: 0,
      entryProgress: 0,
      isPlayingEntry: false,
      expandProgress: 0,
      isPlayingExpand: false,
      currentSpeedMultiplier: 1.0,
      currentAutoRotateSpeed: 0.15,
      fadeInProgress: 0,
      isFadingIn: false,
      galaxyOpacity: 1,
      targetGalaxyOpacity: 1,
      bgStarOpacity: 1,
      targetBgStarOpacity: 1,
      isFadingToStar: false,
      isFadingBack: false,
      hiddenNotified: false,
      currentScatter: 0,
      targetScatter: 0,
      isReversingWarp: false,
      reverseProgress: 0,
      reverseStartEntry: 1,
      defaultMinDist: camera.controls.minDistance,
      defaultMaxDist: camera.controls.maxDistance,
    };
    sceneRef.current = state;

    const initialCameraDistance = camera.camera.position.length();

    if (onCameraReady) {
      onCameraReady(camera);
    }

    const WARP_DURATION = 1.5;   // seconds — camera zoom
    const ENTRY_DURATION = 1.5;  // seconds — particle spread
    let frameCount = 0;
    const ROTATION_UPDATE_INTERVAL = 4; // only push to React every 4th frame (~15fps)

    const animate = () => {
      const id = requestAnimationFrame(animate);
      state.animationId = id;
      frameCount++;

      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // ── SMOOTH OPACITY TWEEN ──
      // Use slower speed fading out, faster speed fading back in
      const opacityLerpSpeed = state.isFadingBack ? 1.6 : 0.5;
      state.galaxyOpacity += (state.targetGalaxyOpacity - state.galaxyOpacity) * Math.min(opacityLerpSpeed * delta, 1);
      state.bgStarOpacity += (state.targetBgStarOpacity - state.bgStarOpacity) * Math.min(opacityLerpSpeed * delta, 1);

      // ── SCATTER ANIMATION ── (slower when dispersing, much faster when converging back so drag resumes quickly)
      const scatterLerpSpeed = state.isFadingBack ? 5.0 : 0.7;
      state.currentScatter += (state.targetScatter - state.currentScatter) * Math.min(scatterLerpSpeed * delta, 1);
      // Clamp close to target to avoid asymptotic stalemate
      if (state.isFadingBack && state.currentScatter < 0.06) state.currentScatter = 0;
      if (state.galaxy) {
        updateGalaxyScatter(state.galaxy.material, state.currentScatter);
      }

      if (state.galaxy) {
        updateGalaxyOpacity(state.galaxy.material, state.galaxyOpacity);
        (state.galaxy.backgroundStars.material as THREE.PointsMaterial).opacity = state.bgStarOpacity;
        (state.galaxy.starCurtain.material as THREE.PointsMaterial).opacity = state.bgStarOpacity * 0.95;
      }

      // ── NOTIFY WHEN GALAXY IS HIDDEN ── (trigger very early, let blur overlay bridge the gap)
      if (state.isFadingToStar && !state.hiddenNotified && state.currentScatter > 0.35) {
        state.hiddenNotified = true;
        if (onGalaxyHidden) onGalaxyHidden();
      }

      // ── NOTIFY WHEN GALAXY IS BACK ──
      if (state.isFadingBack && state.galaxyOpacity > 0.95 && state.currentScatter < 0.05) {
        state.isFadingBack = false;
        // Force full speed
        state.currentSpeedMultiplier = 1.0;
        state.currentAutoRotateSpeed = 0.15;
        state.camera.controls.enabled = true;
        state.camera.controls.autoRotate = true;
        state.camera.controls.minDistance = state.defaultMinDist;
        state.camera.controls.maxDistance = state.defaultMaxDist;
        onZoomComplete();
      }

      // ── REVERSE WARP: Galaxy → idle red-dot (camera zoom-out + particles contract) ──
      if (state.isReversingWarp && state.reverseProgress < 1) {
        let raw = state.reverseProgress + delta / WARP_DURATION;
        if (raw > 1) raw = 1;
        state.reverseProgress = raw;

        // Camera zoom-out (reverse of expand): 1.0×dist → 0.03×dist
        // ✦ easeInCubic: 先快后慢，制造"猛冲入"的穿梭感
        const t = Math.pow(raw, 3);
        const zoomFactor = 1.0 - t * 0.97;
        const targetDist = initialCameraDistance * zoomFactor;
        const dir = camera.camera.position.clone().normalize();
        const newPos = dir.multiplyScalar(targetDist);
        camera.camera.position.copy(newPos);
        camera.camera.lookAt(0, 0, 0);
        state.camera.controls.target.set(0, 0, 0);

        // Particles contract back to singularity
        const fromEntry = state.reverseStartEntry;
        state.entryProgress = fromEntry * (1.0 - raw);
        if (state.entryProgress < 0.002) state.entryProgress = 0.002;
        updateGalaxyUniforms(galaxy.material, elapsed, state.entryProgress);

        // ✦ 延迟淡出：前半段保持明亮，后半段才开始变暗，增强穿梭感
        state.targetGalaxyOpacity = t < 0.5 ? 1.0 : 1.0 - (t - 0.5) * 2.0;

        // ✦ 星幕 & 背景恒星加速旋转，配合相机制造"星星扑面而来"的穿梭感
        if (galaxy.starCurtain) {
          const warpBoost = 1.0 + t * 8.0;
          galaxy.starCurtain.rotation.z += GALAXY_CONFIG.ROTATION_SPEED * warpBoost * 0.6;
          galaxy.starCurtain.rotation.x += GALAXY_CONFIG.ROTATION_SPEED * warpBoost * 0.15;
          galaxy.backgroundStars.rotation.z += GALAXY_CONFIG.ROTATION_SPEED * warpBoost * 0.4;
        }

        if (raw >= 0.998) {
          state.reverseProgress = 1;
          state.entryProgress = 0.002;
          state.targetGalaxyOpacity = 0;
          state.galaxyOpacity = 0;
          // Immediately sync galaxy material opacity to GPU — prevents flash
          if (state.galaxy) {
            updateGalaxyOpacity(state.galaxy.material, 0);
          }
          updateGalaxyUniforms(galaxy.material, elapsed, 0.002);
          // Defer isReversingWarp reset + callback to next rAF frame,
          // so the render on THIS frame still has isReversingWarp=true
          // → skips the normal particle-update branch → no flicker
          requestAnimationFrame(() => {
            state.isReversingWarp = false;
            // Re-enable controls so next entry to galaxy has drag working
            state.camera.controls.enabled = true;
            state.camera.controls.autoRotate = true;
            if (onReverseComplete) onReverseComplete();
          });
        }
      }

      // ── LIGHT-SPEED WARP: Camera + Particles ──
      const isFading = state.isFadingToStar || state.isFadingBack;
      if (!state.isReversingWarp && state.isPlayingExpand && state.expandProgress < 1 && !isFading) {
        state.camera.controls.minDistance = 0.1;
        state.camera.controls.maxDistance = 100;

        let raw = state.expandProgress + delta / WARP_DURATION;
        if (raw > 1) raw = 1;
        state.expandProgress = raw;

        const t = 1 - Math.pow(1 - raw, 3); // easeOutCubic
        const zoomFactor = 0.05 + t * 0.95;
        const targetDist = initialCameraDistance * zoomFactor;

        const dir = camera.camera.position.clone().normalize();
        const newPos = dir.multiplyScalar(targetDist);
        camera.camera.position.copy(newPos);
        camera.camera.lookAt(0, 0, 0);
        state.camera.controls.target.set(0, 0, 0);

        if (raw >= 0.998) {
          state.expandProgress = 1;
          state.isPlayingExpand = false;
          state.camera.controls.minDistance = initialCameraDistance;
          state.camera.controls.maxDistance = initialCameraDistance;
          // Ensure drag controls are enabled after warp completes
          state.camera.controls.enabled = true;
          state.camera.controls.autoRotate = true;
        }
      }

      // ── Particle Warp ── (skip during reverse warp — it manages its own uniforms)
      if (!state.isReversingWarp) {
        if (state.isPlayingEntry && state.entryProgress < 1.0) {
          let raw = state.entryProgress + delta / ENTRY_DURATION;
          if (raw > 1.0) raw = 1.0;
          state.entryProgress = raw;
          // easeOutCubic: 初始加速 + 柔和收尾
          const t = 1 - Math.pow(1 - raw, 3);
          updateGalaxyUniforms(galaxy.material, elapsed, 0.002 + 0.998 * t);

          if (raw >= 0.998) {
            state.entryProgress = 1.0;
            state.isPlayingEntry = false;
          }
        }

        // ── Notify when forward warp finishes (only after warp actually started) ──
        if (!state.isPlayingExpand && !state.isPlayingEntry && !warpCompleteCalledRef.current && state.expandProgress > 0) {
          warpCompleteCalledRef.current = true;
          if (onWarpComplete) onWarpComplete();
        }

        if (state.entryProgress >= 0.998) {
          updateGalaxyUniforms(galaxy.material, elapsed, 1.0);
        } else if (transitionPhaseRef.current === "expanding" && state.entryProgress > 0.01) {
          updateGalaxyUniforms(galaxy.material, elapsed, state.entryProgress);
        } else {
          updateGalaxyUniforms(galaxy.material, elapsed, 0.002);
        }
      }

      // ── Self-rotation ──
      // Only slow down during forward transitions (expanding / entry).
      // When fading back, restore normal speed IMMEDIATELY.
      const isTransitioning = transitionPhaseRef.current === "expanding" || state.isPlayingEntry;
      const isFadingToStar = state.isFadingToStar; // forward fade-out only

      if (state.isFadingBack && !slowRotationRef.current) {
        // Returning from star system → snap to full speed instantly
        state.currentSpeedMultiplier = 1.0;
        state.currentAutoRotateSpeed = 0.15;
      }

      const targetSpeedMul = (slowRotationRef.current || isTransitioning || isFadingToStar || state.isReversingWarp) ? 0.02 : 1.0;
      const targetAutoRotateSpeed = (slowRotationRef.current || isTransitioning || isFadingToStar || state.isReversingWarp) ? 0.02 : 0.15;
      // Use faster lerp when recovering speed (was 0.015 which is too slow)
      const speedLerpFactor = state.currentSpeedMultiplier < 0.3 ? 0.08 : 0.015;
      const autoRotateLerpFactor = state.currentAutoRotateSpeed < 0.05 ? 0.08 : 0.015;

      state.currentSpeedMultiplier += (targetSpeedMul - state.currentSpeedMultiplier) * speedLerpFactor;
      state.currentAutoRotateSpeed += (targetAutoRotateSpeed - state.currentAutoRotateSpeed) * autoRotateLerpFactor;

      // ── 星幕 & 背景恒星：始终缓慢自转，提供环境流动感 ──
      // 注意：reverse warp 动画在自己分支里单独管理转速（带 warpBoost），这里不再双写
      if (galaxy.starCurtain && !state.isReversingWarp) {
        const envRot = state.isFadingToStar ? 0.02 : state.currentSpeedMultiplier;
        galaxy.starCurtain.rotation.z += GALAXY_CONFIG.ROTATION_SPEED * envRot * 0.15;
        galaxy.starCurtain.rotation.x += GALAXY_CONFIG.ROTATION_SPEED * envRot * 0.04;
        galaxy.backgroundStars.rotation.z += GALAXY_CONFIG.ROTATION_SPEED * envRot * 0.08;
        galaxy.backgroundStars.rotation.y += GALAXY_CONFIG.ROTATION_SPEED * envRot * 0.05;
      }

      // ── 银河主体：只在展开状态下旋转 ──
      if (galaxy.points && (state.entryProgress > 0.05 || state.isReversingWarp) && !state.isFadingToStar && (state.galaxyOpacity > 0.05 || state.isReversingWarp)) {
        const rotMul = state.isReversingWarp ? 1.0 : state.currentSpeedMultiplier;
        galaxy.points.rotation.z += GALAXY_CONFIG.ROTATION_SPEED * rotMul;
      }

      state.camera.controls.autoRotateSpeed = state.currentAutoRotateSpeed;
      state.camera.controls.update();

      // ── CAMERA SHAKE during scatter ──
      // Only active during the initial galaxy expansion, NOT during any fade transition.
      // currentScatter > 0.06 avoids triggering at the tail of fade-back when isFading flips off.
      if (state.currentScatter > 0.06 && !isFading) {
        const shakeAmt = state.currentScatter * (1.0 - state.currentScatter) * 0.08;
        const t = elapsed * 60;
        camera.camera.position.x += Math.sin(t * 1.7) * shakeAmt;
        camera.camera.position.y += Math.cos(t * 1.3) * shakeAmt;
        camera.camera.position.z += Math.sin(t * 2.1) * shakeAmt * 0.3;
      }

      renderer.render(scene, camera.camera);

      if (onRotationUpdate && galaxy.points && frameCount % ROTATION_UPDATE_INTERVAL === 0) {
        onRotationUpdate(galaxy.points.rotation.z);
      }
    };

    const onResize = () => {
      handleResize(camera.camera, renderer);
      updateCameraUniform(galaxy.material, window.devicePixelRatio);
    };
    window.addEventListener("resize", onResize);

    animate();

    return () => {
      cancelAnimationFrame(state.animationId);
      window.removeEventListener("resize", onResize);
      if (state.galaxy) {
        disposeGalaxyScene(state.galaxy, state.scene);
      }
      state.renderer.dispose();
      state.renderer.domElement.remove();
      sceneRef.current = null;
    };
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="absolute inset-0 w-full h-full"
        style={{ touchAction: "none" }}
      />
      {/* Scatter flash overlay */}
      <div
        ref={flashRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(180,200,255,0.6) 0%, rgba(100,140,220,0.2) 40%, transparent 70%)',
          opacity: 0,
          zIndex: 5,
        }}
      />
    </>
  );
}
