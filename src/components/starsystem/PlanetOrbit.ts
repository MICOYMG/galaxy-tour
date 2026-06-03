import * as THREE from "three";

export interface OrbitData {
  mesh: THREE.Line;
  planet: THREE.Mesh;
  ringMesh?: THREE.Mesh;
  speed: number;
  radius: number;
  angle: number;
}

/**
 * Create a planet orbit visualization
 * - Elliptical ring (circle in this projection)
 * - Planet dot on the ring
 * - Optional Saturn-like rings
 */
export function createPlanetOrbit(
  scene: THREE.Scene,
  radius: number,
  planetSize: number,
  speed: number,
  color: string,
  hasRings: boolean
): OrbitData {
  const group = new THREE.Group();

  // Orbit circle
  const orbitPoints: THREE.Vector3[] = [];
  const segments = 128;
  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    orbitPoints.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
  }
  const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPoints);
  const orbitMat = new THREE.LineBasicMaterial({
    color: new THREE.Color(color),
    transparent: true,
    opacity: 0.25,
    depthWrite: false,
  });
  const orbitLine = new THREE.Line(orbitGeo, orbitMat);
  scene.add(orbitLine);

  // Planet dot
  const planetGeo = new THREE.SphereGeometry(planetSize * 0.15, 16, 16);
  const planetMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(color),
    transparent: true,
    opacity: 0.9,
  });
  const planetMesh = new THREE.Mesh(planetGeo, planetMat);
  planetMesh.position.set(radius, 0, 0);
  scene.add(planetMesh);

  // Glow ring
  const glowGeo = new THREE.RingGeometry(planetSize * 0.18, planetSize * 0.28, 32);
  const glowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(color),
    transparent: true,
    opacity: 0.3,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const glowRing = new THREE.Mesh(glowGeo, glowMat);
  glowRing.rotation.x = -Math.PI / 2;
  planetMesh.add(glowRing);

  // Saturn-style rings
  let ringMesh: THREE.Mesh | undefined;
  if (hasRings) {
    const ringGeo = new THREE.RingGeometry(planetSize * 0.2, planetSize * 0.35, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI * 0.35;
    planetMesh.add(ringMesh);
  }

  return {
    mesh: orbitLine,
    planet: planetMesh,
    ringMesh,
    speed,
    radius,
    angle: Math.random() * Math.PI * 2,
  };
}

/**
 * Update planet positions along their orbits
 */
export function updateOrbits(orbits: OrbitData[], dt: number): void {
  for (const orbit of orbits) {
    orbit.angle += orbit.speed * dt;
    orbit.planet.position.x = Math.cos(orbit.angle) * orbit.radius;
    orbit.planet.position.z = Math.sin(orbit.angle) * orbit.radius;
  }
}

/**
 * Dispose orbit resources
 */
export function disposeOrbits(scene: THREE.Scene, orbits: OrbitData[]): void {
  for (const orbit of orbits) {
    orbit.planet.geometry.dispose();
    (orbit.planet.material as THREE.Material).dispose();
    orbit.mesh.geometry.dispose();
    (orbit.mesh.material as THREE.Material).dispose();
    scene.remove(orbit.planet);
    scene.remove(orbit.mesh);
  }
}
