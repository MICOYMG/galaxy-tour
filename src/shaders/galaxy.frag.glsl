// Fragment shader - speed-trail warp effect
// vScatterIntensity from vertex shader (used only for fade, no brightness boost)

varying vec3 vColor;
varying float vAlpha;
varying float vDistToCenter;
varying float vDepth;
varying float vSpeedBlur;
varying float vScatterIntensity;

uniform float uTime;
uniform float uProgress;
uniform float uGlobalOpacity;
uniform float uScatter;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float dist = length(uv) * 2.0;

  // Soft circular gradient — cheap discard for fully transparent pixels
  float alpha = 1.0 - smoothstep(0.0, 1.0, dist);

  // Core glow: bright center, soft edge
  float core = smoothstep(0.85, 0.0, dist);
  float halo = exp(-dist * 2.5) * 0.35;

  // During scatter, kill the halo completely for pure particle effect
  if (uScatter > 0.01) {
    halo *= (1.0 - uScatter);
  }
  float combinedGlow = core + halo;

  // Speed streak (only when particles are in warp transit)
  if (vSpeedBlur > 0.01) {
    float stretch = 1.0 + vSpeedBlur * 6.0;
    float streakDist = abs(uv.x) * 2.0 * stretch;
    float streakAlpha = 1.0 - smoothstep(0.0, 1.0, streakDist);
    streakAlpha *= exp(-abs(uv.y) * 4.0 * stretch * 0.5);
    combinedGlow *= mix(1.0, streakAlpha, vSpeedBlur);
  }

  float progressFade = uProgress;
  float finalAlpha = alpha * combinedGlow * vAlpha * progressFade * 0.85 * uGlobalOpacity;

  // SCATTER FADE: particles dim cleanly as they escape
  finalAlpha *= 1.0 - vScatterIntensity * 0.96;

  if (finalAlpha < 0.001) discard;

  vec3 color = vColor;

  // Brightness from distance to point-center, boosted during warp
  float warpBrightness = 1.0 + vSpeedBlur * 1.5;
  float brightness = mix(0.40, 1.0, exp(-dist * 3.5));
  color *= brightness * warpBrightness;

  // Relativistic blueshift during warp
  color += vec3(0.05, 0.08, 0.18) * vSpeedBlur * vAlpha;
  color += vec3(0.03, 0.05, 0.10) * core * vAlpha * (1.0 - vSpeedBlur * 0.5);

  gl_FragColor = vec4(color, finalAlpha);
}
