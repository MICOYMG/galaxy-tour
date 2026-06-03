import * as THREE from "three";
import vertexShader from "@/shaders/galaxy.vert.glsl";
import fragmentShader from "@/shaders/galaxy.frag.glsl";
import { generateGalaxyParticles, GalaxyGeometryData } from "./GalaxyGenerator";

export interface GalaxySceneObjects {
  points: THREE.Points;
  material: THREE.ShaderMaterial;
  geometry: THREE.BufferGeometry;
  data: GalaxyGeometryData;
  backgroundStars: THREE.Points;
  starCurtain: THREE.Points;
}

/**
 * Create the complete galaxy scene
 * - Particle system with custom shader
 * - Background star field
 * - Returns all objects for animation control
 */
export function createGalaxyScene(scene: THREE.Scene): GalaxySceneObjects {
  const data = generateGalaxyParticles();

  // Create BufferGeometry
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(data.positions, 3));
  geometry.setAttribute("aColor", new THREE.BufferAttribute(data.colors, 3));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(data.sizes, 1));
  geometry.setAttribute("aAlpha", new THREE.BufferAttribute(data.alphas, 1));
  geometry.setAttribute("aWaveOffset", new THREE.BufferAttribute(data.waveOffsets, 1));

  // Custom shader material
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uSize: { value: 8 },
      uGlobalOpacity: { value: 1.0 },
      uScatter: { value: 0.0 },
    },
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  // Background star field
  const bgStars = createBackgroundStars();
  scene.add(bgStars);

  // Deep star curtain — dense random particles behind galaxy
  const starCurtain = createStarCurtain();
  scene.add(starCurtain);

  return { points, material, geometry, data, backgroundStars: bgStars, starCurtain };
}

let _bgGlowTexture: THREE.CanvasTexture | null = null;
function getBgGlowTexture(): THREE.CanvasTexture {
  if (_bgGlowTexture) return _bgGlowTexture;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0.0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.06, "rgba(255,255,255,0.9)");
  gradient.addColorStop(0.18, "rgba(255,255,255,0.55)");
  gradient.addColorStop(0.4, "rgba(255,255,255,0.12)");
  gradient.addColorStop(0.7, "rgba(255,255,255,0.02)");
  gradient.addColorStop(1.0, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  _bgGlowTexture = new THREE.CanvasTexture(canvas);
  _bgGlowTexture.needsUpdate = true;
  return _bgGlowTexture;
}

function createBackgroundStars(): THREE.Points {
  const count = 3000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    // Random position on a large sphere
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const radius = 100 + Math.random() * 80;

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);

    // White galaxy backdrop: white stars with subtle blue highlights
    const colorType = Math.random();
    if (colorType < 0.55) {
      // White (dominant)
      colors[i * 3] = 0.75 + Math.random() * 0.25;
      colors[i * 3 + 1] = 0.73 + Math.random() * 0.27;
      colors[i * 3 + 2] = 0.72 + Math.random() * 0.28;
    } else if (colorType < 0.80) {
      // Warm white / cream
      colors[i * 3] = 0.88 + Math.random() * 0.12;
      colors[i * 3 + 1] = 0.82 + Math.random() * 0.15;
      colors[i * 3 + 2] = 0.68 + Math.random() * 0.18;
    } else {
      // Blue-white accent stars
      colors[i * 3] = 0.55 + Math.random() * 0.25;
      colors[i * 3 + 1] = 0.60 + Math.random() * 0.25;
      colors[i * 3 + 2] = 0.80 + Math.random() * 0.20;
    }

    sizes[i] = Math.random() * 1.5 + 0.4;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.3,
    map: getBgGlowTexture(),
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return new THREE.Points(geo, mat);
}

function createStarCurtain(): THREE.Points {
  const count = 12000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  // Large flat box behind galaxy — fills the view with stars
  const width = 120;
  const height = 80;
  const depth = 100;
  const depthOffset = -30; // push entire layer behind the galaxy plane

  for (let i = 0; i < count; i++) {
    // Distribute randomly in a wide, shallow volume
    positions[i * 3] = (Math.random() - 0.5) * width;
    positions[i * 3 + 1] = (Math.random() - 0.5) * height;
    positions[i * 3 + 2] = (Math.random() - 0.5) * depth + depthOffset;

    // Size tiers: tiny dust (60%), small stars (30%), bright specks (10%)
    const tier = Math.random();
    if (tier < 0.60) {
      sizes[i] = Math.random() * 0.08 + 0.02;
    } else if (tier < 0.90) {
      sizes[i] = Math.random() * 0.25 + 0.08;
    } else {
      sizes[i] = Math.random() * 0.6 + 0.25;
    }

    // Color: mostly white with subtle warm/cool tints
    const colorType = Math.random();
    if (colorType < 0.45) {
      // Pure white/cool
      const b = 0.7 + Math.random() * 0.3;
      colors[i * 3] = 0.7 + Math.random() * 0.2;
      colors[i * 3 + 1] = 0.72 + Math.random() * 0.2;
      colors[i * 3 + 2] = b;
    } else if (colorType < 0.75) {
      // Warm gold
      colors[i * 3] = 0.75 + Math.random() * 0.25;
      colors[i * 3 + 1] = 0.6 + Math.random() * 0.2;
      colors[i * 3 + 2] = 0.4 + Math.random() * 0.2;
    } else {
      // Blue-white
      colors[i * 3] = 0.45 + Math.random() * 0.2;
      colors[i * 3 + 1] = 0.5 + Math.random() * 0.25;
      colors[i * 3 + 2] = 0.8 + Math.random() * 0.2;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.22,
    map: getBgGlowTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
  });

  return new THREE.Points(geo, mat);
}

/**
 * Update shader uniforms for animation
 */
export function updateGalaxyUniforms(
  material: THREE.ShaderMaterial,
  time: number,
  progress: number
): void {
  material.uniforms.uTime.value = time;
  material.uniforms.uProgress.value = progress;
}

/**
 * Update global opacity for crossfade transitions
 */
export function updateGalaxyOpacity(
  material: THREE.ShaderMaterial,
  opacity: number
): void {
  material.uniforms.uGlobalOpacity.value = Math.max(0, Math.min(1, opacity));
}

/**
 * Update scatter progress (0 = normal, 1 = particles exploded outward)
 */
export function updateGalaxyScatter(
  material: THREE.ShaderMaterial,
  scatter: number
): void {
  material.uniforms.uScatter.value = Math.max(0, Math.min(1, scatter));
}

/**
 * Dispose galaxy scene resources
 */
export function disposeGalaxyScene(objects: GalaxySceneObjects, scene: THREE.Scene): void {
  scene.remove(objects.points);
  scene.remove(objects.backgroundStars);
  scene.remove(objects.starCurtain);
  objects.geometry.dispose();
  objects.material.dispose();
  objects.backgroundStars.geometry.dispose();
  (objects.backgroundStars.material as THREE.Material).dispose();
  objects.starCurtain.geometry.dispose();
  (objects.starCurtain.material as THREE.Material).dispose();
}
