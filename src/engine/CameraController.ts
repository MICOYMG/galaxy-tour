import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { CANVAS_CONFIG } from "../utils/constants";

export interface CameraSetup {
  camera: THREE.PerspectiveCamera;
  controls: OrbitControls;
}

/**
 * Setup camera and orbit controls
 * - Fixed top-down view matching the reference photo angle (~25° tilt)
 * - ONLY horizontal rotation around galaxy plane (azimuth)
 * - No vertical tilting, no auto-rotate
 * - Tight zoom so galaxy fills screen
 */
export function setupCamera(renderer: THREE.WebGLRenderer): CameraSetup {
  const camera = new THREE.PerspectiveCamera(
    CANVAS_CONFIG.FOV,
    window.innerWidth / window.innerHeight,
    CANVAS_CONFIG.NEAR,
    CANVAS_CONFIG.FAR
  );

  // Position: fixed top-down view at reference photo angle (~25° above plane)
  // Camera looks at origin from a slight tilt to show spiral structure clearly
  const tiltAngle = Math.PI / 2 - 0.44; // ~25 degrees from vertical (0.44 rad)
  const distance = CANVAS_CONFIG.CAMERA_INITIAL_Z;
  camera.position.set(0, distance * Math.sin(tiltAngle), distance * Math.cos(tiltAngle));
  camera.lookAt(0, 0, 0);
  camera.up.set(0, 0, 1); // Z is up in our coordinate system

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;

  // === CRITICAL: Lock to horizontal rotation only (galaxy plane) ===
  // Fix polar angle to prevent any vertical tilting - user can only spin around Z axis
  controls.minPolarAngle = tiltAngle;
  controls.maxPolarAngle = tiltAngle;

  // Disable panning entirely - keep galaxy centered
  controls.enablePan = false;

  // Zoom locked to max (closest) - no zoom in/out, fixed macro shot
  controls.enableZoom = false;
  controls.minDistance = distance;
  controls.maxDistance = distance;

  // Gentle auto-rotate for cinematic feel
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.15;

  // Fixed target at galaxy center
  controls.target.set(0, 0, 0);
  controls.update();

  return { camera, controls };
}

/**
 * Handle window resize
 */
export function handleResize(camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer): void {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

/**
 * Update camera uniform in shader
 */
export function updateCameraUniform(
  material: THREE.ShaderMaterial | null,
  pixelRatio: number
): void {
  if (!material || !material.uniforms) return;
  material.uniforms.uPixelRatio.value = Math.min(pixelRatio, 2);
}
