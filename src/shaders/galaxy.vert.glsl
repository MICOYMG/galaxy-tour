// Vertex shader - light-speed warp entry animation
// Particles blast from origin to their target positions at light-speed
// uScatter: 0 = normal, 1 = particles explode outward in an energetic burst

attribute float aSize;
attribute vec3 aColor;
attribute float aAlpha;
attribute float aWaveOffset;

varying vec3 vColor;
varying float vAlpha;
varying float vDistToCenter;
varying float vDepth;
varying float vSpeedBlur;
varying float vScatterIntensity;

uniform float uPixelRatio;
uniform float uSize;
uniform float uProgress;
uniform float uTime;
uniform float uScatter;

// Hash function for per-particle randomness
float hash(float n) {
  return fract(sin(n) * 43758.5453123);
}

void main() {
  vec3 targetPos = position;

  // ── SCATTER: explosive outward burst (only when active) ──
  float scatterTrail = 0.0;
  if (uScatter > 0.001) {
    float r = length(targetPos.xy);
    vec3 scatterDir;
    if (r > 0.01) {
      scatterDir = normalize(vec3(targetPos.xy, targetPos.z * 0.5));
    } else {
      float ra = hash(aWaveOffset * 137.0) * 6.2832;
      scatterDir = vec3(cos(ra), sin(ra), hash(aWaveOffset * 271.0) * 2.0 - 1.0);
      scatterDir = normalize(scatterDir);
    }

    float chaos = hash(aWaveOffset * 73.0 + floor(aWaveOffset * 10.0) * 0.618);
    float delay = chaos * 0.25 + smoothstep(0.0, 8.0, r) * 0.12;
    float speed = 0.6 + chaos * 0.4;
    float particleScatter = smoothstep(delay, delay + 0.15, uScatter * speed);
    float overshoot = sin(particleScatter * 3.14159) * 0.12 * (1.0 - particleScatter);

    float baseDist = 5.0 + chaos * 18.0;
    float radialBonus = r * 3.5;
    float scatterDist = baseDist + radialBonus;

    targetPos += scatterDir * (particleScatter + overshoot) * scatterDist;
    scatterTrail = (particleScatter - overshoot * 0.3);
  }
  vScatterIntensity = scatterTrail;

  vec3 pos;
  float rPos = length(targetPos.xy);

  // --- LIGHT-SPEED WARP ---
  float t = uProgress * uProgress * (3.0 - 2.0 * uProgress);
  float stagger = aWaveOffset * 0.12;
  float tStaggered = clamp((t - stagger) / (1.0 - stagger), 0.0, 1.0);

  pos = targetPos * tStaggered;

  // --- SPEED BLUR FACTOR ---
  float speedPeak = smoothstep(0.02, 0.15, tStaggered) * (1.0 - smoothstep(0.5, 0.85, tStaggered));
  vSpeedBlur = speedPeak * 0.9;

  // --- Wave undulation (only after particles reach near-target) ---
  float waveAmp = 0.06 * smoothstep(0.85, 1.0, tStaggered);
  float wave = sin(uTime * 0.8 + aWaveOffset) * waveAmp;
  float waveZ = cos(uTime * 0.65 + aWaveOffset * 1.7) * waveAmp * 0.5;

  if (rPos > 0.01) {
    pos.x += (pos.x / rPos) * wave;
    pos.y += (pos.y / rPos) * wave;
  }
  pos.z += waveZ;

  vec4 modelPosition = modelMatrix * vec4(pos, 1.0);
  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;

  gl_Position = projectedPosition;

  vColor = aColor;
  vAlpha = aAlpha;
  vDistToCenter = rPos;
  vDepth = -viewPosition.z;

  float sizeProgress = smoothstep(0.0, 0.4, tStaggered);
  gl_PointSize = uSize * uPixelRatio * aSize * 0.55;
  gl_PointSize *= (280.0 / -viewPosition.z);
  gl_PointSize = clamp(gl_PointSize, 1.0, 7.0);

  float scatterShrink = 1.0 - scatterTrail * 0.55;
  gl_PointSize *= mix(0.25, 1.0, sizeProgress) * scatterShrink;
}
