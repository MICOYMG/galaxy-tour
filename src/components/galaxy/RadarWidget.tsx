import { useEffect, useRef, useCallback, useState } from "react";
import type { VisibleLabel } from "../../hooks/useScreenProjection";

interface RadarWidgetProps {
  visibleLabels: VisibleLabel[];
  coreScreen: { x: number; y: number };
  coreLabel: VisibleLabel | null;
  onReturn: () => void;
}

// ─── Fibonacci Sphere point generator ──────────────────────────────
function generateSpherePoints(count: number, radius: number) {
  const points: { x: number; y: number; z: number }[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const rAtY = Math.sqrt(1 - y * y);
    const theta = phi * i;

    points.push({
      x: Math.cos(theta) * rAtY * radius,
      y: y * radius,
      z: Math.sin(theta) * rAtY * radius,
    });
  }

  return points;
}

// ─── Build edge list for wireframe (connect nearby points) ─────────
function buildEdges(points: Array<{ x: number; y: number; z: number }>, maxDist: number) {
  const edges: [number, number][] = [];
  const n = points.length;

  for (let i = 0; i < n; i++) {
    for (let j = i + 2; j < n; j++) {
      const dx = points[i].x - points[j].x;
      const dy = points[i].y - points[j].y;
      const dz = points[i].z - points[j].z;
      const d = dx * dx + dy * dy + dz * dz;
      if (d < maxDist * maxDist && d > 0.001) {
        edges.push([i, j]);
      }
    }
  }

  return edges;
}

const POINT_COUNT = 280;
const SPHERE_RADIUS = 42;
const EDGE_MAX_DIST = 22;

// Lerp helper for smooth transitions
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function RadarWidget({
  visibleLabels,
  coreScreen,
  coreLabel,
  onReturn,
}: RadarWidgetProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999, prevX: -9999, prevY: -9999 });
  const mouseSpeedRef = useRef(0);      // raw mouse px/frame
  const mouseTurbulenceRef = useRef(0); // smoothed 0..1 turbulence
  const animFrameRef = useRef(0);
  const timeRef = useRef(0);

  // Smooth state interpolation refs
  const targetStateRef = useRef<"idle" | "hover">("idle");
  const stateLerpRef = useRef(0); // 0=idle, 1=hover

  const [hoverState, setHoverState] = useState<"idle" | "star" | "radar">("idle");
  const [hoveredName, setHoveredName] = useState("");
  const [hoveredNameCN, setHoveredNameCN] = useState("");

  // Pre-compute static geometry
  const pointsDataRef = useRef<{
    basePoints: ReturnType<typeof generateSpherePoints>;
    edges: ReturnType<typeof buildEdges>;
    noiseOffsets: Float32Array;
    sonarPhases: Float32Array; // per-point sonar wave phase offset
    sonarSpeeds: Float32Array; // per-point sonar wave speed variation
  } | null>(null);

  if (!pointsDataRef.current) {
    const pts = generateSpherePoints(POINT_COUNT, SPHERE_RADIUS);
    const edgs = buildEdges(pts, EDGE_MAX_DIST);
    const offsets = new Float32Array(POINT_COUNT * 3);
    const sonarPhase = new Float32Array(POINT_COUNT);
    const sonarSpeed = new Float32Array(POINT_COUNT);
    for (let i = 0; i < POINT_COUNT; i++) {
      offsets[i * 3] = Math.random() * Math.PI * 2;
      offsets[i * 3 + 1] = Math.random() * Math.PI * 2;
      offsets[i * 3 + 2] = Math.random() * Math.PI * 2;
      // Sonar: each point has unique phase and speed for organic ripple feel
      sonarPhase[i] = Math.random() * Math.PI * 2;
      sonarSpeed[i] = 0.6 + Math.random() * 1.4;
    }
    pointsDataRef.current = {
      basePoints: pts,
      edges: edgs,
      noiseOffsets: offsets,
      sonarPhases: sonarPhase,
      sonarSpeeds: sonarSpeed,
    };
  }

  // ─── Global mouse tracking + velocity ───────────────────────────
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const prev = mouseRef.current;
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      // raw speed in px/frame, clamped to reasonable max
      mouseSpeedRef.current = Math.min(Math.sqrt(dx * dx + dy * dy), 40);
      mouseRef.current = { x: e.clientX, y: e.clientY, prevX: prev.x, prevY: prev.y };
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  // ─── Unified hover detection — single large hit area per label + radar ──
  const detectHover = useCallback(() => {
    if (!containerRef.current) return;

    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    // Unified large hit area for radar center (covers the entire widget roughly)
    const containerRect = containerRef.current.getBoundingClientRect();
    const radarCx = containerRect.left + containerRect.width / 2;
    const radarCy = containerRect.top + containerRect.height / 2;

    // Check radar hover first (larger unified area)
    const radarHitRadius = 95; // enlarged to cover both dot and text area conceptually
    if (Math.hypot(mx - radarCx, my - radarCy) < radarHitRadius) {
      targetStateRef.current = "hover";
      setHoverState("radar");
      return;
    }

    // Check star labels with generous unified hit radius (covers both red dot AND text)
    const labelHitRadius = 75; // large enough to cover text above/below and the dot

    if (coreLabel) {
      const sx = coreLabel.screenPosition.x;
      const sy = coreLabel.screenPosition.y;
      if (Math.hypot(mx - sx, my - sy) < labelHitRadius) {
        targetStateRef.current = "hover";
        setHoverState("star");
        setHoveredName(coreLabel.entry.name);
        setHoveredNameCN(coreLabel.entry.nameCN);
        return;
      }
    }

    for (const lbl of visibleLabels) {
      const sx = lbl.screenPosition.x;
      const sy = lbl.screenPosition.y;
      if (Math.hypot(mx - sx, my - sy) < labelHitRadius) {
        targetStateRef.current = "hover";
        setHoverState("star");
        setHoveredName(lbl.entry.name);
        setHoveredNameCN(lbl.entry.nameCN);
        return;
      }
    }

    targetStateRef.current = "idle";
    setHoverState("idle");
  }, [visibleLabels, coreLabel]);

  // ─── Render loop ────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !pointsDataRef.current) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const data = pointsDataRef.current;
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;

    // Smooth transition speed
    const LERP_SPEED = 0.04;
    // Turbulence decay factor per frame (higher = faster decay when mouse stops)
    const TURB_DECAY = 0.88; // decay faster — feels snappier
    // Speed-to-turbulence mapping: lower divisor = more sensitive
    // Even ~5 px/frame movement starts producing visible turbulence
    const SPEED_THRESHOLD = 10;

    const render = () => {
      timeRef.current += 0.016;
      const t = timeRef.current;

      ctx.clearRect(0, 0, W, H);

      // ── Mouse turbulence: highly sensitive continuous 0..1 ──
      const rawSpeed = mouseSpeedRef.current;
      // More aggressive mapping — tiny movements already register
      const targetTurb = Math.min(rawSpeed / SPEED_THRESHOLD, 1);
      // Very fast rise on any movement, smooth exponential decay
      if (targetTurb > mouseTurbulenceRef.current) {
        mouseTurbulenceRef.current = lerp(mouseTurbulenceRef.current, targetTurb, 0.18);
      } else {
        mouseTurbulenceRef.current *= TURB_DECAY;
      }
      const turb = mouseTurbulenceRef.current; // 0..1 continuous

      // Smoothly interpolate display state
      const targetVal = targetStateRef.current === "hover" ? 1 : 0;
      stateLerpRef.current = lerp(stateLerpRef.current, targetVal, LERP_SPEED);
      const hoverBlend = stateLerpRef.current;

      // ── Sonar wave parameters ──
      const sonarWaveCount = 3;
      const sonarBaseSpeed = 1.8;

      // Rotation speed — subtle spin slows when hovering
      const rotSpeed = lerp(0.007, 0.003, hoverBlend);

      // Color — unified red-orange
      const baseR = 232, baseG = 80, baseB = 58;
      const brighten = Math.round(hoverBlend * 30);
      const dotColorBase = `${baseR + brighten},${baseG + Math.round(hoverBlend * 20)},${baseB}`;
      const lineColorAlpha = lerp(0.08, 0.22, hoverBlend);
      const dotGlowAlpha = lerp(0.15, 0.45, hoverBlend);

      // ═══════════════════════════════════════════════════════════
      // TURBULENCE-DRIVEN RADIAL SURFACE WAVES
      // idle (turb≈0):  subtle surface texture     ~5% radius (tight shell)
      // fast mouse (turb≈1): violent bumps/bursts  ~55% radius (breaks out)
      // ═══════════════════════════════════════════════════════════

      // Power-curve mapping: low turb = very tight, high turb = explosive
      const distScale = Math.pow(turb, 0.6) * 0.55; // turb=0→0, turb=1→0.55

      // Transform points
      const projected: Array<{ px: number; py: number; z: number; brightness: number }> = [];

      for (let i = 0; i < data.basePoints.length; i++) {
        const p = data.basePoints[i];
        const off = data.noiseOffsets;

        // Rotate around Y axis
        const cosR = Math.cos(t * rotSpeed * 60);
        const sinR = Math.sin(t * rotSpeed * 60);
        let rx = p.x * cosR + p.z * sinR;
        let ry = p.y;
        let rz = -p.x * sinR + p.z * cosR;

        // Slight tilt
        const tiltX = 0.35;
        const cosT = Math.cos(tiltX);
        const sinT = Math.sin(tiltX);
        const ty = ry * cosT - rz * sinT;
        const tz = ry * sinT + rz * cosT;
        ry = ty;
        rz = tz;

        // Distance & normal
        const pointDistFromCenter = Math.sqrt(rx * rx + ry * ry + rz * rz);
        const invDist = pointDistFromCenter > 0.001 ? 1 / pointDistFromCenter : 1;
        const nx = rx * invDist;
        const ny = ry * invDist;
        const nz = rz * invDist;

        // ═════════ SURFACE DISPLACEMENT — THIN SHELL ══════════
        // Pure RADIAL displacement keeps sharp sphere outline.
        // Reference: DESIGN ARCHIVE008 style — clear spherical shell
        // with organic surface texture that intensifies with mouse speed.

        // --- Multi-frequency surface noise (Perlin-like octaves) ---
        // Octave 1: large slow undulations — gives the shell its "breathing" shape
        const wave1 =
          Math.sin(t * 0.8  + off[i * 3] * 6) *
          Math.cos(t * 0.6  + off[i * 3 + 1] * 5);
        // Octave 2: medium bumps — the main visible texture
        const wave2 =
          Math.sin(t * 2.0  + off[i * 3 + 1] * 8) *
          Math.cos(t * 1.6  + off[i * 3 + 2] * 7) *
          Math.sin(t * 1.2  + off[i * 3] * 4);
        // Octave 3: fine grain — subtle surface detail
        const wave3 =
          Math.sin(t * 5.0  + off[i * 3 + 2] * 13) *
          Math.cos(t * 4.2  + off[i * 3] * 11);

        // --- Sonar rings: concentric expanding ridges ---
        let sonarVal = 0;
        for (let w = 0; w < 3; w++) {
          const wavePhase = (t * 1.8 * (1 + w * 0.35) + w * 2.1) % 8;
          const ringPos = (wavePhase % 4) * (SPHERE_RADIUS * 0.40);
          const distToRing = Math.abs(pointDistFromCenter - ringPos);
          const ringWidth = 10 + w * 5;
          // Sharp ridge profile
          const ringInfluence = Math.exp(-(distToRing * distToRing) / (ringWidth * ringWidth));
          const osc = Math.sin(
            t * data.sonarSpeeds[i] * 2.4 + data.sonarPhases[i] + w * 1.7
          );
          sonarVal += ringInfluence * osc;
        }

        // --- Combine into total radial offset ---
        // Idle base: very small, keeps tight shell appearance
        const baseDisplacement =
          wave1 * 0.45 +
          wave2 * 0.25 +
          wave3 * 0.08 +
          sonarVal * 0.15;

        // Turbulence chaos layer: high-frequency violent jitter at high turb
        const turbulenceChaos = turb * (
          Math.sin(t * 8  + off[i * 3] * 19) * 0.30 +
          Math.cos(t * 13 + off[i * 3 + 1] * 27) * 0.18 +
          Math.sin(t * 17 + off[i * 3 + 2] * 31) * 0.10
        );

        // Final offset: base is always present but tiny when turb=0;
        // turbulence amplifies everything dramatically
        const totalRadialOffset = baseDisplacement * (1 + turb * 2.0) + turbulenceChaos;

        // Apply radial displacement — pure normal direction preserves shell shape
        const radialPush = totalRadialOffset * distScale * SPHERE_RADIUS;
        rx += nx * radialPush;
        ry += ny * radialPush;
        rz += nz * radialPush;

        // Hover: gently contract sphere inward smoothly
        if (hoverBlend > 0.01) {
          const cf = lerp(1, 0.90, hoverBlend);
          rx *= cf;
          ry *= cf;
          rz *= cf;
        }

        const scale = 1 / (1 + rz * 0.02);
        const px = cx + rx * scale;
        const py = cy + ry * scale;
        const brightness = (rz + SPHERE_RADIUS) / (SPHERE_RADIUS * 2);

        projected.push({ px, py, z: rz, brightness });
      }

      // Draw edges (lines between nearby points) — defines the wireframe shell
      ctx.lineWidth = 0.3 + hoverBlend * 0.12;
      for (const [ai, bi] of data.edges) {
        const a = projected[ai];
        const b = projected[bi];
        // Aggressive back-face culling — only draw front-facing edges
        if (a.z < -SPHERE_RADIUS * 0.45 || b.z < -SPHERE_RADIUS * 0.45) continue;
        // Depth-weighted brightness: front edges much brighter than back edges
        const avgBright = (a.brightness + b.brightness) * 0.5;
        // Strong depth falloff: front=full alpha, back=near zero
        const depthFalloff = Math.pow(avgBright, 1.4);
        const edgeAlpha = lineColorAlpha * depthFalloff * (0.5 + hoverBlend * 0.5);
        if (edgeAlpha < 0.01) continue;
        ctx.strokeStyle = `rgba(${dotColorBase},${edgeAlpha})`;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.stroke();
      }

      // Draw dots — depth-sorted visual for clear shell perception
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        // Hide back-facing dots completely for clean shell outline
        if (pt.z < -SPHERE_RADIUS * 0.4) continue;

        // Strong depth weighting — front dots are large & bright, rear dots tiny & dim
        const depthW = Math.pow(pt.brightness, 1.3); // 0..1, heavily biased toward front

        const alpha = lerp(0.18, 0.40, hoverBlend) + depthW * lerp(0.55, 0.50, hoverBlend);
        const size = lerp(0.4, 0.7, hoverBlend) + depthW * lerp(1.0, 0.8, hoverBlend);

        // Subtle glow (smaller to keep shell crisp)
        const glowSize = size * lerp(1.5, 2.8, hoverBlend);
        const glowAlpha = dotGlowAlpha * alpha * lerp(0.15, 0.35, hoverBlend) * depthW;
        const grd = ctx.createRadialGradient(pt.px, pt.py, 0, pt.px, pt.py, glowSize);
        grd.addColorStop(0, `rgba(${dotColorBase},${glowAlpha})`);
        grd.addColorStop(1, `rgba(${dotColorBase},0)`);
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, glowSize, 0, Math.PI * 2);
        ctx.fill();

        // Dot core
        ctx.fillStyle = `rgba(${dotColorBase},${alpha})`;
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outer ring decorations (HUD-style circles)
      const ringAlpha = lerp(0.06, 0.22, hoverBlend);
      ctx.strokeStyle = `rgba(${dotColorBase},${ringAlpha})`;
      ctx.lineWidth = 0.5;

      // Outer ring
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(cx, cy, SPHERE_RADIUS + 10, 0, Math.PI * 2);
      ctx.stroke();

      // Inner ring
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, SPHERE_RADIUS + 20, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([]);

      // Cross-hair lines (subtle)
      ctx.strokeStyle = `rgba(${dotColorBase},${lerp(0.04, 0.08, hoverBlend)})`;
      ctx.lineWidth = 0.4;
      const crossLen = SPHERE_RADIUS + 16;
      ctx.beginPath();
      ctx.moveTo(cx - crossLen, cy);
      ctx.lineTo(cx + crossLen, cy);
      ctx.moveTo(cx, cy - crossLen);
      ctx.lineTo(cx, cy + crossLen);
      ctx.stroke();

      // Tick marks around outer ring
      for (let tick = 0; tick < 24; tick++) {
        const angle = (tick / 24) * Math.PI * 2 + t * 0.05;
        const innerR = SPHERE_RADIUS + 8;
        const outerR = SPHERE_RADIUS + 14;
        const tickAlpha = lerp(0.05, 0.2, hoverBlend);
        ctx.strokeStyle = `rgba(${dotColorBase},${tickAlpha})`;
        ctx.lineWidth = tick % 6 === 0 ? 1.2 : 0.5;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR);
        ctx.lineTo(cx + Math.cos(angle) * outerR, cy + Math.sin(angle) * outerR);
        ctx.stroke();
      }

      // Run hover detection
      detectHover();

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animFrameRef.current);
  }, [detectHover, hoverState]);

  // ─── Click handler ──────────────────────────────────────────────
  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onReturn();
    },
    [onReturn]
  );

  return (
    <div
      ref={containerRef}
      className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[18]"
      style={{ width: 180, height: 160 }}
    >
      {/* Hover label above radar — centered */}
      {(hoverState === "star" || hoverState === "radar") && (
        <div
          className="absolute left-0 right-0 top-0 pointer-events-none flex flex-col items-center transition-opacity duration-300"
          style={{
            transform: "translateY(-100%)",
            paddingTop: 8,
            opacity: 1,
          }}
        >
          {hoverState === "star" && hoveredName && (
            <>
              <span
                className="font-orbitron text-xs tracking-widest uppercase text-center"
                style={{
                  color: "#E8503A",
                  textShadow: "0 0 8px rgba(232,80,58,0.5), 0 0 16px rgba(232,80,58,0.2)",
                }}
              >
                {hoveredName}
              </span>
              <span
                className="font-noto text-[10px] tracking-wider mt-0.5 text-center"
                style={{ color: "rgba(240,120,90,0.65)" }}
              >
                {hoveredNameCN}
              </span>
            </>
          )}
          {hoverState === "radar" && (
            <span
              className="font-orbitron text-[11px] tracking-[0.2em] uppercase text-center"
              style={{
                color: "#E8503A",
                textShadow: "0 0 8px rgba(232,80,58,0.5), 0 0 16px rgba(232,80,58,0.15)",
              }}
            >
              RETURN 返回
            </span>
          )}
        </div>
      )}

      {/* Radar canvas */}
      <canvas
        ref={canvasRef}
        width={180}
        height={160}
        onClick={handleClick}
        className="cursor-pointer"
        style={{ touchAction: "none" }}
      />
    </div>
  );
}
