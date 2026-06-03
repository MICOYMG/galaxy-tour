import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface BlackHoleViewProps {
  visible?: boolean;
}

/* ══════════════════════════════════════════════════════════════
   SPACETIME CURVATURE GRID — Edge Dissolve
   
   • Lines end at ~78% radius, particles fill the outer edge
   • Particles scattered around line vertices, dissolving outward
   ══════════════════════════════════════════════════════════════ */

interface LineData {
  line: THREE.Line;
  basePositions: Float32Array;
  baseColors: Float32Array;
  type: 'radial' | 'ring';
  angle: number;
  radius: number;
}

interface ParticleRef {
  baseX: number;
  baseY: number;
  baseZ: number;
  baseRadius: number;
  baseAngle: number;
  orbitSpeed: number;
  phase: number;
}

interface SpiralData {
  angle: number;
  radius: number;
  orbitSpeed: number;
  depth: number;
  phase: number;
}

function colorByRadius(r: number, maxR: number): [number, number, number] {
  const t = Math.min(r / maxR, 1.0);
  const gb = 0.08 + t * 0.87;
  return [1.0, gb, gb];
}

/*
 * ── Gravity Well Grid (lines end at ~78%) ──
 */
function createGravityWell(
  maxRadius: number,
  depth: number,
  radialCount: number,
  ringCount: number,
): { group: THREE.Group; lineData: LineData[] } {
  const group = new THREE.Group();
  const lineData: LineData[] = [];
  const eps = 0.15;

  const lineEndR = maxRadius * 0.78;
  const ringEndR = maxRadius * 0.72;

  function wellDepth(r: number): number {
    return (-depth) / (r + eps);
  }

  const matRadial = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
  });

  const matRing = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
  });

  // ── Radial Lines (to lineEndR) ──
  for (let i = 0; i < radialCount; i++) {
    const theta = (i / radialCount) * Math.PI * 2;
    const pts: THREE.Vector3[] = [];
    const segments = 60;

    for (let s = 0; s <= segments; s++) {
      const t = Math.pow(s / segments, 1.5);
      const r = t * lineEndR;
      pts.push(new THREE.Vector3(r * Math.cos(theta), wellDepth(r), r * Math.sin(theta)));
    }

    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const colArr = new Float32Array(pts.length * 3);
    for (let j = 0; j < pts.length; j++) {
      const r = Math.sqrt(pts[j].x ** 2 + pts[j].z ** 2);
      const [cr, cg, cb] = colorByRadius(r, maxRadius);
      colArr[j * 3] = cr;
      colArr[j * 3 + 1] = cg;
      colArr[j * 3 + 2] = cb;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colArr, 3));

    const line = new THREE.Line(geo, matRadial);
    group.add(line);

    const basePos = new Float32Array(pts.length * 3);
    for (let j = 0; j < pts.length; j++) {
      basePos[j * 3] = pts[j].x;
      basePos[j * 3 + 1] = pts[j].y;
      basePos[j * 3 + 2] = pts[j].z;
    }
    lineData.push({ line, basePositions: basePos, baseColors: new Float32Array(colArr), type: 'radial', angle: theta, radius: 0 });
  }

  // ── Concentric Rings (to ringEndR) ──
  for (let i = 1; i <= ringCount; i++) {
    let t: number;
    if (i <= ringCount * 0.6) {
      t = Math.pow(i / (ringCount * 0.6), 2) * 0.4;
    } else {
      t = 0.4 + ((i - ringCount * 0.6) / (ringCount * 0.4)) * 0.6;
    }
    const r = t * ringEndR;
    if (r < 0.05) continue;

    const z = wellDepth(r);
    const pts: THREE.Vector3[] = [];
    const ringSegments = 128;
    for (let j = 0; j <= ringSegments; j++) {
      const phi = (j / ringSegments) * Math.PI * 2;
      pts.push(new THREE.Vector3(r * Math.cos(phi), z, r * Math.sin(phi)));
    }

    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const [cr, cg, cb] = colorByRadius(r, maxRadius);
    const colArr = new Float32Array(pts.length * 3);
    for (let j = 0; j < pts.length; j++) {
      colArr[j * 3] = cr;
      colArr[j * 3 + 1] = cg;
      colArr[j * 3 + 2] = cb;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colArr, 3));

    const line = new THREE.Line(geo, matRing);
    group.add(line);

    const basePos = new Float32Array(pts.length * 3);
    for (let j = 0; j < pts.length; j++) {
      basePos[j * 3] = pts[j].x;
      basePos[j * 3 + 1] = pts[j].y;
      basePos[j * 3 + 2] = pts[j].z;
    }
    lineData.push({ line, basePositions: basePos, baseColors: new Float32Array(colArr), type: 'ring', angle: 0, radius: r });
  }

  // ── Inner rings (tiny, keep full) ──
  const innerMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
  });
  for (let i = 1; i <= 8; i++) {
    const r = 0.04 + i * 0.055;
    const z = wellDepth(r);
    const pts: THREE.Vector3[] = [];
    for (let j = 0; j <= 96; j++) {
      const phi = (j / 96) * Math.PI * 2;
      pts.push(new THREE.Vector3(r * Math.cos(phi), z, r * Math.sin(phi)));
    }

    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const [cr, cg, cb] = colorByRadius(r, maxRadius);
    const colArr = new Float32Array(pts.length * 3);
    for (let j = 0; j < pts.length; j++) {
      colArr[j * 3] = cr;
      colArr[j * 3 + 1] = cg;
      colArr[j * 3 + 2] = cb;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colArr, 3));

    const line = new THREE.Line(geo, innerMat);
    group.add(line);

    const basePos = new Float32Array(pts.length * 3);
    for (let j = 0; j < pts.length; j++) {
      basePos[j * 3] = pts[j].x;
      basePos[j * 3 + 1] = pts[j].y;
      basePos[j * 3 + 2] = pts[j].z;
    }
    lineData.push({ line, basePositions: basePos, baseColors: new Float32Array(colArr), type: 'ring', angle: 0, radius: r });
  }

  return { group, lineData };
}

/*
 * ── Edge Dissolve Particles ──
 *
 * Two layers:
 * 1. Vertex-bound: clustered around line vertices (outer 35% of each line)
 * 2. Trail: particles extending beyond each radial line endpoint to maxRadius
 */
function createEdgeParticles(
  lineData: LineData[],
  maxRadius: number,
  depth: number,
  eps: number,
): { points: THREE.Points; refs: ParticleRef[] } {
  const refs: ParticleRef[] = [];

  function randSpread(scale: number) { return (Math.random() - 0.5) * scale; }

  for (const ld of lineData) {
    const n = ld.basePositions.length / 3;
    const bp = ld.basePositions;

    if (ld.type === 'radial') {
      // Sample from outer 40% of line length, density ∝ r³ → peak at edge
      const startIdx = Math.floor(n * 0.60);
      for (let vi = startIdx; vi < n; vi++) {
        const bx = bp[vi * 3], by = bp[vi * 3 + 1], bz = bp[vi * 3 + 2];
        const r = Math.sqrt(bx * bx + bz * bz);
        const edgeT = r / maxRadius;

        // Cubic density: very sparse inward, dense at edge
        const baseCount = 5 + Math.floor(50 * Math.pow(edgeT, 3));
        const pCount = Math.min(baseCount, 50);
        const scatter = 0.02 + edgeT * 0.35;

        for (let p = 0; p < pCount; p++) {
          const px = bx + randSpread(scatter);
          const pz = bz + randSpread(scatter);
          refs.push({
            baseX: px,
            baseY: by + randSpread(scatter * 0.7),
            baseZ: pz,
            baseRadius: Math.sqrt(px * px + pz * pz),
            baseAngle: Math.atan2(pz, px),
            orbitSpeed: 0.002 + Math.random() * 0.006,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      // Trail beyond line endpoint (cluster toward outer edge)
      const lastIdx = n - 1;
      const lx = bp[lastIdx * 3], ly = bp[lastIdx * 3 + 1], lz = bp[lastIdx * 3 + 2];
      const lr = Math.sqrt(lx * lx + lz * lz);
      const lang = Math.atan2(lz, lx);

      const trailCount = 50;
      for (let p = 0; p < trailCount; p++) {
        // Non-linear: cluster toward outer edge (pow < 1 → dense at end)
        const tt = Math.pow((p + 1) / trailCount, 0.45);
        const er = lr + tt * (maxRadius - lr);
        const ey = (-depth) / (er + eps);
        const scatter = 0.03 + tt * 0.45;
        const px = er * Math.cos(lang) + randSpread(scatter);
        const pz = er * Math.sin(lang) + randSpread(scatter);
        refs.push({
          baseX: px,
          baseY: ey + randSpread(scatter * 0.7),
          baseZ: pz,
          baseRadius: Math.sqrt(px * px + pz * pz),
          baseAngle: Math.atan2(pz, px),
          orbitSpeed: 0.002 + Math.random() * 0.006,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    // Ring particles: outer 50%, density ∝ r³
    if (ld.type === 'ring' && ld.radius > maxRadius * 0.4) {
      for (let vi = 0; vi < n; vi += 2) {
        const bx = bp[vi * 3], by = bp[vi * 3 + 1], bz = bp[vi * 3 + 2];
        const r = Math.sqrt(bx * bx + bz * bz);
        const edgeT = r / maxRadius;

        const baseCount = 2 + Math.floor(25 * Math.pow(edgeT, 3));
        const pCount = Math.min(baseCount, 25);
        const scatter = 0.02 + edgeT * 0.3;

        for (let p = 0; p < pCount; p++) {
          const px = bx + randSpread(scatter);
          const pz = bz + randSpread(scatter);
          refs.push({
            baseX: px,
            baseY: by + randSpread(scatter * 0.7),
            baseZ: pz,
            baseRadius: Math.sqrt(px * px + pz * pz),
            baseAngle: Math.atan2(pz, px),
            orbitSpeed: 0.002 + Math.random() * 0.006,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    }
  }

  /* Build BufferGeometry */
  const count = refs.length;
  const posArr = new Float32Array(count * 3);
  const colArr = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const r = Math.min(Math.sqrt(refs[i].baseX ** 2 + refs[i].baseZ ** 2), maxRadius);
    posArr[i * 3] = refs[i].baseX;
    posArr[i * 3 + 1] = refs[i].baseY;
    posArr[i * 3 + 2] = refs[i].baseZ;

    const [cr, cg, cb] = colorByRadius(r, maxRadius);
    colArr[i * 3] = cr;
    colArr[i * 3 + 1] = cg;
    colArr[i * 3 + 2] = cb;

    const edgeFactor = Math.min(r / maxRadius, 1.0);
    sizes[i] = 0.09 + edgeFactor * 0.38;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const mat = new THREE.ShaderMaterial({
    uniforms: { uPR: { value: Math.min(window.devicePixelRatio, 2) } },
    vertexShader: `
      attribute float size;
      attribute vec3 color;
      uniform float uPR;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * uPR * (60.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float a = smoothstep(0.5, 0.05, d) * 0.55;
        gl_FragColor = vec4(vColor, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return { points: new THREE.Points(geo, mat), refs };
}

/*
 * ── Spiral Ingest Particles ──
 *
 * Diffuse particles scattered in the outer band (50%→100% radius).
 * Each particle slowly spirals inward along the funnel surface,
 * simulating matter being drawn into the black hole.
 */
function createSpiralParticles(
  count: number,
  maxRadius: number,
  depth: number,
  eps: number,
): { points: THREE.Points; data: Float32Array } {
  const data = new Float32Array(count * 5); // angle, radius, orbitSpeed, depth, phase
  const posArr = new Float32Array(count * 3);
  const colArr = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    // Edge-biased distribution (sqrt → more at edge)
    const edgeT = 0.55 + Math.pow(Math.random(), 0.55) * 0.45;
    const r = edgeT * maxRadius;
    const angle = Math.random() * Math.PI * 2;
    const y = (-depth) / (r + eps);

    data[i * 5] = angle;
    data[i * 5 + 1] = r;
    data[i * 5 + 2] = 0.0001 + Math.random() * 0.0003; // nearly stopped orbit
    data[i * 5 + 3] = y;
    data[i * 5 + 4] = Math.random() * Math.PI * 2;

    posArr[i * 3] = r * Math.cos(angle);
    posArr[i * 3 + 1] = y;
    posArr[i * 3 + 2] = r * Math.sin(angle);

    const [cr, cg, cb] = colorByRadius(r, maxRadius);
    colArr[i * 3] = cr;
    colArr[i * 3 + 1] = cg;
    colArr[i * 3 + 2] = cb;

    sizes[i] = 0.07 + edgeT * 0.26;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const mat = new THREE.ShaderMaterial({
    uniforms: { uPR: { value: Math.min(window.devicePixelRatio, 2) } },
    vertexShader: `
      attribute float size;
      attribute vec3 color;
      uniform float uPR;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * uPR * (70.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float a = smoothstep(0.5, 0.02, d) * 0.45;
        gl_FragColor = vec4(vColor, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return { points: new THREE.Points(geo, mat), data };
}

/*
 * ── Fine Background Stars ──
 */
function createStarField(count: number): THREE.Points {
  const pos = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 40 + Math.random() * 30;
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = (Math.random() - 0.35) * 25;
    pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    sizes[i] = 0.12 + Math.random() * 0.4;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uPR: { value: Math.min(window.devicePixelRatio, 2) } },
    vertexShader: `
      attribute float size;
      uniform float uPR;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * uPR * (50.0 / -mvPos.z);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float a = smoothstep(0.5, 0.1, d) * 0.4;
        gl_FragColor = vec4(vec3(0.7, 0.78, 0.94), a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.Points(geo, mat);
}

/* ══════════════════════════════════════════════════════════════
   MAIN
   ══════════════════════════════════════════════════════════════ */

export default function BlackHoleView({ visible = true }: BlackHoleViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  type AnimPhase = 'entering' | 'stable' | 'exiting';
  const phaseRef = useRef<AnimPhase>('entering');
  const sRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    id: number;
    lineData: LineData[];
    edgeParticles: THREE.Points;
    particleRefs: ParticleRef[];
    spiralParticles: THREE.Points;
    spiralData: Float32Array;
    MAX_R: number;
    DEPTH: number;
    EPS: number;
    phaseStartTime: number;
    entryDuration: number;
    exitDuration: number;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x030308, 1);
    Object.assign(renderer.domElement.style, {
      position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
    });
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030308);

    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 500);
    camera.position.set(0, 4.5, 14);
    camera.lookAt(0, -1.2, 0);

    const MAX_R = 7.0;
    const DEPTH = 5.0;
    const EPS = 0.15;

    // Stars
    const stars = createStarField(1200);
    scene.add(stars);

    // Gravity grid (short lines)
    const { group: grid, lineData } = createGravityWell(MAX_R, DEPTH, 28, 18);
    scene.add(grid);

    // Edge dissolve particles
    const { points: edgeParticles, refs: particleRefs } = createEdgeParticles(lineData, MAX_R, DEPTH, EPS);
    scene.add(edgeParticles);

    // Spiral ingest particles (diffuse, slowly spiraling inward)
    const { points: spiralParticles, data: spiralData } = createSpiralParticles(5000, MAX_R, DEPTH, EPS);
    scene.add(spiralParticles);

    const ENTRY_DURATION = 1.8;
    const EXIT_DURATION = 1.35;
    const state = {
      renderer, scene, camera, id: 0, lineData, edgeParticles, particleRefs, spiralParticles, spiralData,
      MAX_R, DEPTH, EPS,
      phaseStartTime: performance.now() * 0.001,
      entryDuration: ENTRY_DURATION,
      exitDuration: EXIT_DURATION,
    };
    sRef.current = state;
    phaseRef.current = 'entering';

    // ═══ ANIMATION ═══
    const animate = () => {
      state.id = requestAnimationFrame(animate);
      const now = performance.now() * 0.001;
      const t = now;

      // Determine transition progress based on phase
      const phase = phaseRef.current;
      const rawT = (now - state.phaseStartTime) / (phase === 'entering' ? state.entryDuration : state.exitDuration);
      const clampedT = Math.max(0, Math.min(rawT, 1.0));

      // Smooth easing: quartic for both entry and exit
      let transitionT: number;
      if (phase === 'entering') {
        // easeOutQuart — smooth deceleration at the end
        transitionT = 1 - Math.pow(1 - clampedT, 4);
      } else if (phase === 'exiting') {
        // easeInQuart — smooth acceleration from the start, then particles scatter fast
        transitionT = Math.pow(clampedT, 4);
      } else {
        transitionT = 1.0;
      }

      // For entry: transitionT goes 0→1 (scattered→target)
      // For exit:  transitionT goes 0→1 (target→scattered), so lerp is reversed
      const entryT = phase === 'exiting' ? (1 - transitionT) : transitionT;

      // Auto-switch from entering to stable when animation finishes
      if (phase === 'entering' && clampedT >= 1.0) {
        phaseRef.current = 'stable';
      }

      // Container opacity for exit fade
      if (containerRef.current && phase === 'exiting') {
        containerRef.current.style.opacity = String(1 - clampedT);
      }

      /* Grid — vertices fly in from random directions, coalesce into lines */
      state.lineData.forEach((ld) => {
        const positions = ld.line.geometry.attributes.position.array as Float32Array;
        const n = positions.length / 3;

        for (let i = 0; i < n; i++) {
          // Scatter offset per vertex (deterministic hash → each vertex has unique fly-in origin)
          const hash = ((Math.sin(i * 127.1 + ld.angle * 42.7 + ld.radius * 91.3) * 43758.5453) % 1 + 1) % 1;
          const sa = hash * Math.PI * 2;
          const sd = 8 + hash * 18;
          const sx = sd * Math.cos(sa);
          const sy = 3 + hash * 7;
          const sz = sd * Math.sin(sa);

          // Lerp from scattered position → base position
          positions[i * 3] = sx + (ld.basePositions[i * 3] - sx) * entryT;
          positions[i * 3 + 1] = sy + (ld.basePositions[i * 3 + 1] - sy) * entryT;
          positions[i * 3 + 2] = sz + (ld.basePositions[i * 3 + 2] - sz) * entryT;

          const px = positions[i * 3];
          const pz = positions[i * 3 + 2];
          const r = Math.sqrt(px * px + pz * pz);
          const ang = Math.atan2(pz, px);

          const amp = 0.18 * Math.pow(Math.min(r / state.MAX_R, 1.0), 1.4) * entryT;
          const wave =
            Math.sin(r * 4.5 - t * 1.2 + ang * 2.8) * 0.6 +
            Math.sin(r * 8.0 + t * 0.9 + ang * 5.0) * 0.35 +
            Math.sin(r * 2.2 - t * 0.5 + ang * 1.5) * 0.3 +
            Math.cos(r * 6.0 + t * 1.5 - ang * 3.5) * 0.3;

          positions[i * 3 + 1] += (wave / 3.5) * amp;

          const xyAmp = 0.03 * Math.pow(Math.min(r / state.MAX_R, 1.0), 2.0) * entryT;
          positions[i * 3] += Math.sin(r * 6.0 - t * 0.8 + ang) * xyAmp;
          positions[i * 3 + 2] += Math.cos(r * 6.0 + t * 0.8 + ang) * xyAmp;
        }

        ld.line.geometry.attributes.position.needsUpdate = true;
        ld.line.geometry.computeBoundingSphere();
      });

      /* Edge particles — slow spiral + micro-shimmer, fly in from afar */
      {
        const posArr = state.edgeParticles.geometry.attributes.position.array as Float32Array;
        const colArr = state.edgeParticles.geometry.attributes.color!.array as Float32Array;
        const count = posArr.length / 3;

        for (let i = 0; i < count; i++) {
          const ref = state.particleRefs[i];
          let angle = ref.baseAngle + t * ref.orbitSpeed * 0.25;
          let r = ref.baseRadius - 0.00006 * ref.orbitSpeed;

          if (r < 0.03) {
            r = ref.baseRadius;
            angle = ref.baseAngle;
          }

          // Entry: lerp from scattered far position → target
          const hash = ((Math.sin(i * 97.3 + ref.phase * 53.7) * 43758.5453) % 1 + 1) % 1;
          const sa = hash * Math.PI * 2;
          const sd = 8 + hash * 18;
          const sx = sd * Math.cos(sa);
          const sy = 3 + hash * 7;
          const sz = sd * Math.sin(sa);

          const tx = r * Math.cos(angle);
          const ty = ref.baseY;
          const tz = r * Math.sin(angle);

          posArr[i * 3] = sx + (tx - sx) * entryT;
          posArr[i * 3 + 1] = sy + (ty - sy) * entryT;
          posArr[i * 3 + 2] = sz + (tz - sz) * entryT;

          const jitter = 0.015 * entryT;
          posArr[i * 3] += Math.sin(t * 0.7 + ref.phase) * jitter;
          posArr[i * 3 + 1] += Math.cos(t * 0.5 + ref.phase * 1.3) * jitter * 0.6;
          posArr[i * 3 + 2] += Math.sin(t * 0.6 + ref.phase * 0.8) * jitter;

          const [cr, cg, cb] = colorByRadius(r, state.MAX_R);
          colArr[i * 3] = cr;
          colArr[i * 3 + 1] = cg;
          colArr[i * 3 + 2] = cb;
        }

        state.edgeParticles.geometry.attributes.position.needsUpdate = true;
        state.edgeParticles.geometry.attributes.color!.needsUpdate = true;
      }

      /* Spiral ingest particles — slow spiral toward center, fly in from afar */
      {
        const posArr = state.spiralParticles.geometry.attributes.position.array as Float32Array;
        const colArr = state.spiralParticles.geometry.attributes.color!.array as Float32Array;
        const pCount = posArr.length / 3;
        const sd = state.spiralData;

        for (let i = 0; i < pCount; i++) {
          let angle = sd[i * 5];
          let r = sd[i * 5 + 1];
          const orbitSpeed = sd[i * 5 + 2];
          const phase = sd[i * 5 + 4];

          // Nearly stopped spiral: angle increases, radius decreases
          angle += t * orbitSpeed * 0.006;
          r -= 0.0000004 * orbitSpeed;

          // Reset if reaches center
          if (r < 0.1) {
            r = state.MAX_R * 0.7 + Math.random() * state.MAX_R * 0.3;
            angle = Math.random() * Math.PI * 2;
          }

          sd[i * 5] = angle;
          sd[i * 5 + 1] = r;

          // Entry: lerp from scattered far position → target
          const hash = ((Math.sin(i * 73.1 + phase * 41.9) * 43758.5453) % 1 + 1) % 1;
          const sa = hash * Math.PI * 2;
          const sd2 = 8 + hash * 20;
          const sx = sd2 * Math.cos(sa);
          const sy = 3 + hash * 8;
          const sz = sd2 * Math.sin(sa);

          const y = (-state.DEPTH) / (r + state.EPS);
          const tx = r * Math.cos(angle);
          const ty = y;
          const tz = r * Math.sin(angle);

          posArr[i * 3] = sx + (tx - sx) * entryT;
          posArr[i * 3 + 1] = sy + (ty - sy) * entryT;
          posArr[i * 3 + 2] = sz + (tz - sz) * entryT;

          // Color tracks radius (red→white as it approaches edge on reset)
          const [cr, cg, cb] = colorByRadius(r, state.MAX_R);
          colArr[i * 3] = cr;
          colArr[i * 3 + 1] = cg;
          colArr[i * 3 + 2] = cb;
        }

        state.spiralParticles.geometry.attributes.position.needsUpdate = true;
        state.spiralParticles.geometry.attributes.color!.needsUpdate = true;
      }

      stars.rotation.y += 0.00003;

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(state.id);
      window.removeEventListener('resize', onResize);
      renderer.domElement.remove();
      scene.traverse((obj: any) => {
        if (obj.geometry) obj.geometry.dispose();
        const m = obj.material;
        if (m) Array.isArray(m) ? m.forEach((mm: any) => mm.dispose()) : m.dispose();
      });
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    if (!visible && sRef.current) {
      phaseRef.current = 'exiting';
      sRef.current.phaseStartTime = performance.now() * 0.001;
    }
  }, [visible]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-10 bg-[#030308]" style={{ transition: 'opacity 0.15s ease-out' }}>
      <div ref={ref} className="absolute inset-0" />
    </div>
  );
}
