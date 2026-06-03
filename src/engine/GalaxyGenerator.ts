import * as THREE from "three";
import { seededRandom, gaussianRandom, logSpiral, lerpColor } from "../utils/math";
import { GALAXY_CONFIG } from "../utils/constants";

export interface GalaxyGeometryData {
  positions: Float32Array;
  colors: Float32Array;
  sizes: Float32Array;
  alphas: Float32Array;
  waveOffsets: Float32Array;
  starLabels: Array<{
    id: string;
    name: string;
    nameCN: string;
    position: THREE.Vector3;
    angle: number;
    distance: number;
  }>;
}

/**
 * Generate CLASSIC SPIRAL galaxy particles.
 * - 4 symmetric logarithmic spiral arms from center
 * - Bright core bulge
 * - Dust lanes trailing arms
 * - Edge halo and background scatter
 *
 * Budget (300k):
 *   Core bulge:    10%
 *   Spiral arms:   60%
 *   Dust lanes:    15%
 *   Edge halo:      8%
 *   Bright specks:  5%
 *   Bg scatter:     2%
 */
export function generateGalaxyParticles(): GalaxyGeometryData {
  const total = GALAXY_CONFIG.PARTICLE_COUNT;

  const coreCount     = Math.floor(total * 0.10);
  const armCount      = Math.floor(total * 0.60);
  const perArm        = Math.floor(armCount / 4);
  const dustLaneCount = Math.floor(total * 0.15);
  const edgeHaloCount = Math.floor(total * 0.08);
  const speckCount    = Math.floor(total * 0.05);

  const positions   = new Float32Array(total * 3);
  const colors      = new Float32Array(total * 3);
  const sizes       = new Float32Array(total);
  const alphas      = new Float32Array(total);
  const waveOffsets = new Float32Array(total);
  const starLabels: GalaxyGeometryData["starLabels"] = [];

  const rand = seededRandom(42);
  let idx = 0;

  const bulgeZ = (r: number): number => {
    const norm = r / GALAXY_CONFIG.GALAXY_RADIUS;
    const bulge = Math.exp(-norm * norm * 5.5);
    return 0.02 + bulge * 0.70 + (1 - bulge) * 0.04;
  };

  // Spiral parameters
  const spiralA = 1.0;
  const spiralB = 0.22;
  const maxTheta = Math.log(GALAXY_CONFIG.GALAXY_RADIUS / spiralA) / spiralB;

  // 4 symmetric arms, each offset by 90°
  const armBaseAngles = [0, Math.PI / 2, Math.PI, Math.PI * 1.5];

  // Star label definitions (placed along specific arms)
  const labelDefs = [
    { id: "solar", name: "Solar System",   nameCN: "太阳系", armIdx: 0, fraction: 0.28 },
    { id: "alpha-centauri", name: "Alpha Centauri", nameCN: "比邻星", armIdx: 0, fraction: 0.18 },
    { id: "sirius", name: "Sirius",         nameCN: "天狼星", armIdx: 1, fraction: 0.36 },
    { id: "vega", name: "Vega",           nameCN: "织女星", armIdx: 1, fraction: 0.50 },
    { id: "betelgeuse", name: "Betelgeuse",     nameCN: "参宿四", armIdx: 2, fraction: 0.42 },
    { id: "rigel", name: "Rigel",          nameCN: "参宿七", armIdx: 2, fraction: 0.30 },
    { id: "polaris", name: "Polaris",        nameCN: "北极星", armIdx: 3, fraction: 0.46 },
    { id: "capella", name: "Capella",        nameCN: "五车二", armIdx: 3, fraction: 0.26 },
  ];

  // ========== CORE BULGE (10%) - bright spherical nucleus ==========
  for (let i = 0; i < coreCount; i++) {
    const dist = Math.abs(gaussianRandom(rand, 0, GALAXY_CONFIG.CORE_RADIUS * 0.35));
    const theta = rand() * Math.PI * 2;
    const phi = (rand() - 0.5) * Math.PI * 0.25;
    const rProj = dist * Math.cos(phi);

    positions[idx * 3]     = rProj * Math.cos(theta);
    positions[idx * 3 + 1] = rProj * Math.sin(theta);
    positions[idx * 3 + 2] = dist * Math.sin(phi) * 0.45;

    const t = dist / (GALAXY_CONFIG.CORE_RADIUS * 0.35);
    const col = lerpColor(
      { r: 1.0, g: 1.0, b: 0.97 },
      { r: 0.97, g: 0.95, b: 0.90 },
      t
    );
    colors[idx * 3]     = col.r;
    colors[idx * 3 + 1] = col.g;
    colors[idx * 3 + 2] = col.b;

    sizes[idx]        = rand() * 0.35 + 0.80;
    alphas[idx]       = rand() * 0.18 + 0.52;
    waveOffsets[idx]  = rand() * Math.PI * 2;
    idx++;
  }

  // ========== SPIRAL ARMS (60%) — 4 symmetric logarithmic spiral arms ==========
  for (let arm = 0; arm < 4; arm++) {
    const armBase = armBaseAngles[arm];

    for (let i = 0; i < perArm; i++) {
      const t = i / perArm;
      const theta = t * maxTheta;
      const spiralAngle = theta + armBase;
      const spiral = logSpiral(theta, spiralA, spiralB);

      const noiseRadial  = gaussianRandom(rand, 0, 0.08 + t * 0.45);
      const noiseLateral = gaussianRandom(rand, 0, 0.06 + t * 0.50);
      const actualRadius = spiral.r + noiseRadial;
      const angleJitter  = noiseLateral / Math.max(actualRadius, 0.4);
      const finalAngle   = spiralAngle + angleJitter;

      const x = actualRadius * Math.cos(finalAngle);
      const y = actualRadius * Math.sin(finalAngle);
      const z = gaussianRandom(rand, 0, bulgeZ(actualRadius)) * GALAXY_CONFIG.ARM_SPREAD;

      positions[idx * 3]     = x;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z;

      // Arm color: bright near center, fading to blue-white then dim
      let col;
      if (t < 0.10) {
        col = lerpColor({ r: 0.96, g: 0.94, b: 0.90 }, { r: 0.90, g: 0.88, b: 0.84 }, t / 0.10);
      } else if (t < 0.30) {
        col = lerpColor({ r: 0.90, g: 0.88, b: 0.84 }, { r: 0.80, g: 0.79, b: 0.78 }, (t - 0.10) / 0.20);
      } else if (t < 0.55) {
        col = lerpColor({ r: 0.80, g: 0.79, b: 0.78 }, { r: 0.62, g: 0.62, b: 0.65 }, (t - 0.30) / 0.25);
      } else {
        col = lerpColor({ r: 0.62, g: 0.62, b: 0.65 }, { r: 0.32, g: 0.32, b: 0.36 }, (t - 0.55) / 0.45);
      }

      // Occasional blue/hot star highlights
      if (rand() < 0.07 && t > 0.05 && t < 0.60) {
        const bs = rand() * 0.38 + 0.22;
        col = { r: Math.max(col.r * 0.65, 0.52), g: Math.max(col.g * 0.72, 0.58), b: Math.min(col.b + bs, 1.0) };
      }
      if (rand() < 0.04 && t > 0.03 && t < 0.70) {
        col = { r: Math.min(col.r + 0.16, 1.0), g: Math.min(col.g + 0.14, 1.0), b: Math.min(col.b + 0.13, 1.0) };
      }

      colors[idx * 3]     = col.r;
      colors[idx * 3 + 1] = col.g;
      colors[idx * 3 + 2] = col.b;

      sizes[idx]        = rand() * 0.42 + (1 - t) * 0.40;
      alphas[idx]       = rand() * 0.10 + 0.24 * (1 - t * 0.30);
      waveOffsets[idx]  = rand() * Math.PI * 2;

      // Star labels
      for (const label of labelDefs) {
        if (label.armIdx === arm && Math.abs(t - label.fraction) < 0.005) {
          const lt = label.fraction * maxTheta;
          const ls = logSpiral(lt, spiralA, spiralB);
          const lx = ls.r * Math.cos(armBase + lt);
          const ly = ls.r * Math.sin(armBase + lt);
          starLabels.push({
            id: label.id,
            name: label.name,
            nameCN: label.nameCN,
            position: new THREE.Vector3(
              lx + gaussianRandom(rand, 0, 0.03),
              ly + gaussianRandom(rand, 0, 0.03),
              0
            ),
            angle: (armBase + lt) % (Math.PI * 2),
            distance: Math.sqrt(lx * lx + ly * ly),
          });
        }
      }
      idx++;
    }
  }

  // ========== DUST CLOUDS (15%) — trailing between arms ==========
  for (let i = 0; i < dustLaneCount; i++) {
    const arm = Math.floor(rand() * 4);
    const armBase = armBaseAngles[arm];
    const t = Math.pow(rand(), 0.65);
    const theta = t * maxTheta * (0.8 + rand() * 0.4);
    const dustOffset = (rand() - 0.5) * Math.PI * 0.35;
    const spiral = logSpiral(theta, spiralA, spiralB);
    const finalAngle = armBase + theta + dustOffset;
    const spreadR = gaussianRandom(rand, 0, 1.6 + t * 4.0);
    const spreadL = gaussianRandom(rand, 0, 1.2 + t * 3.5);
    const radius = Math.max(0.3, spiral.r + spreadR);
    const angleOff = spreadL / Math.max(radius, 0.5);

    const x = radius * Math.cos(finalAngle + angleOff);
    const y = radius * Math.sin(finalAngle + angleOff);

    positions[idx * 3]     = x;
    positions[idx * 3 + 1] = y;
    const rFromCenter = Math.sqrt(x * x + y * y);
    positions[idx * 3 + 2] = gaussianRandom(rand, 0, bulgeZ(rFromCenter) * 1.5) * GALAXY_CONFIG.ARM_SPREAD;

    const ct = Math.min(rFromCenter / (GALAXY_CONFIG.GALAXY_RADIUS * 1.1), 1);
    const col = lerpColor({ r: 0.38, g: 0.37, b: 0.39 }, { r: 0.15, g: 0.15, b: 0.17 }, ct);
    const boost = rand() < 0.04 ? 0.18 : 0;
    colors[idx * 3]     = Math.min(col.r + boost, 0.68);
    colors[idx * 3 + 1] = Math.min(col.g + boost, 0.66);
    colors[idx * 3 + 2] = Math.min(col.b + boost, 0.71);

    sizes[idx]        = rand() * 0.42 + 0.08;
    alphas[idx]       = rand() * 0.06 + 0.022;
    waveOffsets[idx]  = rand() * Math.PI * 2;
    idx++;
  }

  // ========== BRIGHT SPECKS (5%) ==========
  for (let i = 0; i < speckCount; i++) {
    const angle = rand() * Math.PI * 2;
    const radius = GALAXY_CONFIG.CORE_RADIUS * 0.3 + rand() * GALAXY_CONFIG.GALAXY_RADIUS * 0.85;
    positions[idx * 3]     = radius * Math.cos(angle);
    positions[idx * 3 + 1] = radius * Math.sin(angle);
    positions[idx * 3 + 2] = gaussianRandom(rand, 0, bulgeZ(radius) * 0.6);

    colors[idx * 3]     = 0.9 + rand() * 0.10;
    colors[idx * 3 + 1] = 0.88 + rand() * 0.12;
    colors[idx * 3 + 2] = 0.86 + rand() * 0.14;

    sizes[idx]        = rand() * 0.25 + 0.25;
    alphas[idx]       = rand() * 0.35 + 0.40;
    waveOffsets[idx]  = rand() * Math.PI * 2;
    idx++;
  }

  // ========== EDGE HALO (8%) ==========
  for (let i = 0; i < edgeHaloCount; i++) {
    const angle = rand() * Math.PI * 2;
    const targetR = GALAXY_CONFIG.GALAXY_RADIUS * (0.65 + rand() * 0.80);
    const radius = targetR + gaussianRandom(rand, 0, targetR * 0.30);
    positions[idx * 3]     = radius * Math.cos(angle);
    positions[idx * 3 + 1] = radius * Math.sin(angle);
    positions[idx * 3 + 2] = gaussianRandom(rand, 0, bulgeZ(radius) * 1.2);

    const t = Math.min(radius / (GALAXY_CONFIG.GALAXY_RADIUS * 1.4), 1);
    const col = lerpColor({ r: 0.24, g: 0.23, b: 0.26 }, { r: 0.06, g: 0.06, b: 0.08 }, t);
    colors[idx * 3]     = col.r;
    colors[idx * 3 + 1] = col.g;
    colors[idx * 3 + 2] = col.b;

    sizes[idx]        = rand() * 0.30 + 0.04;
    alphas[idx]       = rand() * 0.040 + 0.012;
    waveOffsets[idx]  = rand() * Math.PI * 2;
    idx++;
  }

  // ========== BACKGROUND SCATTER (remainder) ==========
  const rem = total - idx;
  for (let i = 0; i < rem; i++) {
    const angle = rand() * Math.PI * 2;
    const radius = Math.abs(gaussianRandom(rand, GALAXY_CONFIG.GALAXY_RADIUS * 0.85, 16));
    positions[idx * 3]     = radius * Math.cos(angle);
    positions[idx * 3 + 1] = radius * Math.sin(angle);
    positions[idx * 3 + 2] = gaussianRandom(rand, 0, bulgeZ(radius) * 0.7);

    const t = Math.min(radius / (GALAXY_CONFIG.GALAXY_RADIUS * 1.5), 1);
    const col = lerpColor({ r: 0.15, g: 0.14, b: 0.17 }, { r: 0.03, g: 0.03, b: 0.04 }, t);
    colors[idx * 3]     = col.r;
    colors[idx * 3 + 1] = col.g;
    colors[idx * 3 + 2] = col.b;

    sizes[idx]        = rand() * 0.12 + 0.02;
    alphas[idx]       = rand() * 0.020 + 0.006;
    waveOffsets[idx]  = rand() * Math.PI * 2;
    idx++;
  }

  return { positions, colors, sizes, alphas, waveOffsets, starLabels };
}
