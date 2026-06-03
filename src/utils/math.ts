/**
 * Mathematical utilities for galaxy generation
 * - Logarithmic spiral calculations
 * - Gaussian noise functions
 * - Color interpolation helpers
 */

/** Simple pseudo-random number generator with seed */
export function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** 3D Gaussian noise approximation using box-muller */
export function gaussianRandom(rand: () => number, mean = 0, std = 1): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = rand();
  while (v === 0) v = rand();
  return mean + std * Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

/** Logarithmic spiral: r = a * e^(b*theta) */
export function logSpiral(theta: number, a: number, b: number): { r: number; x: number; y: number } {
  const r = a * Math.exp(b * theta);
  return { r, x: r * Math.cos(theta), y: r * Math.sin(theta) };
}

/** Linear interpolation between two colors */
export function lerpColor(
  c1: { r: number; g: number; b: number },
  c2: { r: number; g: number; b: number },
  t: number
): { r: number; g: number; b: number } {
  return {
    r: c1.r + (c2.r - c1.r) * t,
    g: c1.g + (c2.g - c1.g) * t,
    b: c1.b + (c2.b - c1.b) * t,
  };
}

/** Smoothstep easing */
export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
