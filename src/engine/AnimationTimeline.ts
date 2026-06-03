import gsap from "gsap";
import { ANIMATION } from "../utils/constants";
import type { CameraSetup } from "./CameraController";

export interface TransitionTarget {
  position: { x: number; y: number; z: number };
  target: { x: number; y: number; z: number };
  fov?: number;
}

/**
 * Play galaxy entry animation - particles burst out from center
 * Returns a promise that resolves when animation completes
 */
export function playEntryAnimation(
  onProgress: (p: number) => void
): Promise<void> {
  return new Promise((resolve) => {
    const obj = { progress: 0 };
    gsap.to(obj, {
      progress: 1,
      duration: ANIMATION.ENTRY_DURATION,
      ease: ANIMATION.ENTRY_EASE,
      onUpdate: () => onProgress(obj.progress),
      onComplete: () => resolve(),
    });
  });
}

/**
 * Fly camera from galaxy view to a specific star system
 */
export function flyToStarSystem(
  camera: CameraSetup,
  target: TransitionTarget,
  duration = ANIMATION.TRANSITION_DURATION
): Promise<void> {
  const tl = gsap.timeline();

  return new Promise((resolve) => {
    tl.to(camera.camera.position, {
      x: target.position.x,
      y: target.position.y,
      z: target.position.z,
      duration,
      ease: "power2.inOut",
    })
      .to(
        camera.controls.target,
        {
          x: target.target.x,
          y: target.target.y,
          z: target.target.z,
          duration,
          ease: "power2.inOut",
        },
        "<"
      )
      .to(
        camera.camera,
        {
          fov: target.fov || 30,
          duration,
          ease: "power2.inOut",
          onUpdate: () => camera.camera.updateProjectionMatrix(),
        },
        "<"
      )
      .eventCallback("onComplete", resolve);
  });
}

/**
 * Return camera to galaxy overview position
 */
export function returnToGalaxy(camera: CameraSetup): Promise<void> {
  return flyToStarSystem(camera, {
    position: { x: 0, y: 0, z: 50 },
    target: { x: 0, y: 0, z: 0 },
    fov: 60,
  });
}
