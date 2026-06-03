import { useEffect, useRef } from "react";

interface BlackHoleWidgetProps {
  width?: number;
  height?: number;
}

// ── Black Hole Visualization ───────────────────────────────────────
// Renders: singularity, photon sphere, accretion disk particles,
// gravitational field lines spiraling inward, event horizon glow.
// Inspired by embedding diagram / vector field visualizations.

export default function BlackHoleWidget({ width = 360, height = 280 }: BlackHoleWidgetProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Array<{
    r: number;
    theta: number;
    speed: float;
    size: float;
    alpha: float;
    life: number;
  }>>([]);
  const fieldParticlesRef = useRef<Array<{
    angle: number;
    dist: number;
    speed: float;
    trail: Array<{ x: number; y: number }>;
  }>>([]);

  // Initialize particles once
  useEffect(() => {
    // Accretion disk particles
    const accParticles: typeof particlesRef.current = [];
    for (let i = 0; i < 180; i++) {
      const r = 28 + Math.random() * 75 + Math.pow(Math.random(), 3) * 50;
      accParticles.push({
        r,
        theta: Math.random() * Math.PI * 2,
        speed: 0.4 / Math.sqrt(r) + Math.random() * 0.15,
        size: 0.4 + Math.random() * 1.5,
        alpha: 0.25 + Math.random() * 0.55,
        life: Math.random(),
      });
    }
    particlesRef.current = accParticles;

    // Field line tracer particles
    const fp: typeof fieldParticlesRef.current = [];
    const FIELD_LINES = 16;
    for (let li = 0; li < FIELD_LINES; li++) {
      for (let pi = 0; pi < 6; pi++) {
        fp.push({
          angle: (li / FIELD_LINES) * Math.PI * 2 + (Math.random() - 0.5) * 0.15,
          dist: 35 + pi * 18 + Math.random() * 10,
          speed: 0.6 + Math.random() * 0.8,
          trail: [],
        });
      }
    }
    fieldParticlesRef.current = fp;

    return () => cancelAnimationFrame(animRef.current);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = width;
    const H = height;
    const cx = W * 0.5;
    const cy = H * 0.52;
    const RS = 10; // Schwarzschild radius (event horizon)
    const PHOTON_R = RS * 1.8; // photon sphere

    let t = 0;

    function lerp(a: number, b: number, t: number): number {
      return a + (b - a) * t;
    }

    function draw() {
      t += 0.016;
      ctx.clearRect(0, 0, W, H);

      // ════════════════════════════════════════════════════
      // BACKGROUND GLOW — warm orange-red ambient radiation
      // ════════════════════════════════════════════════════
      const bgGlow = ctx.createRadialGradient(cx, cy, RS, cx, cy, 130);
      bgGlow.addColorStop(0, "rgba(30,8,5,0)");
      bgGlow.addColorStop(0.25, "rgba(80,25,12,0.06)");
      bgGlow.addColorStop(0.55, "rgba(120,40,18,0.04)");
      bgGlow.addColorStop(1, "rgba(20,6,4,0)");
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, W, H);

      // ════════════════════════════════════════════════════
      // GRAVITATIONAL FIELD LINES — spiral into singularity
      // Vector field: F(x,y) ∝ (-y - x*r², x - y*r²)
      // ════════════════════════════════════════════════════
      const FIELD_LINE_COUNT = 14;
      const MAX_FIELD_DIST = 125;

      for (let fi = 0; fi < FIELD_LINE_COUNT; fi++) {
        const baseAngle = (fi / FIELD_LINE_COUNT) * Math.PI * 2;
        const hueShift = fi * 2;

        ctx.save();
        ctx.globalAlpha = 0.18;
        ctx.strokeStyle = `hsl(${14 + hueShift}, ${65 + fi % 3 * 10}%, ${42 + fi % 4 * 5}%)`;
        ctx.lineWidth = 0.45;
        ctx.setLineDash([2, 7]);
        ctx.lineDashOffset = -t * 18;

        ctx.beginPath();
        let first = true;
        // Trace from outside inwards
        for (let step = 0; step < 90; step++) {
          const progress = step / 89;
          // Parametric spiral: start far, spiral in
          const dist = lerp(MAX_FIELD_DIST, PHOTON_R * 0.9, Math.pow(progress, 0.7));
          const turns = 1.8 + progress * 2.2;
          const ang = baseAngle + turns * Math.PI * 2 + t * (0.08 + progress * 0.22);

          const px = cx + Math.cos(ang) * dist;
          const py = cy + Math.sin(ang) * dist * 0.62; // flatten Y for perspective tilt

          if (first) { ctx.moveTo(px, py); first = false; }
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Solid underlay for field lines (subtle glow)
      ctx.globalAlpha = 0.05;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([]);
      for (let fi = 0; fi < FIELD_LINE_COUNT; fi++) {
        const baseAngle = (fi / FIELD_LINE_COUNT) * Math.PI * 2;
        ctx.beginPath();
        let first = true;
        for (let step = 0; step < 70; step++) {
          const progress = step / 69;
          const dist = lerp(MAX_FIELD_DIST * 0.85, PHOTON_R, Math.pow(progress, 0.65));
          const turns = 1.8 + progress * 2.2;
          const ang = baseAngle + turns * Math.PI * 2 + t * (0.08 + progress * 0.22);
          const px = cx + Math.cos(ang) * dist;
          const py = cy + Math.sin(ang) * dist * 0.62;
          if (first) { ctx.moveTo(px, py); first = false; }
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `rgba(${180 + fi * 4},${60 + fi * 2},${30},0.9)`;
        ctx.stroke();
      }

      // ════════════════════════════════════════════════════
      // ACCRETION DISK — elliptical particle ring system
      // ════════════════════════════════════════════════════
      const TILT = 0.58; // viewing angle tilt

      for (const p of particlesRef.current) {
        p.life += 0.008 * p.speed;
        if (p.life > 1) {
          p.life = 0;
          p.r = 28 + Math.random() * 80 + Math.pow(Math.random(), 3) * 50;
          p.theta = Math.random() * Math.PI * 2;
        }

        // Keplerian orbital speed: inner orbits faster
        p.theta += p.speed * (1 + 0.5 / Math.sqrt(p.r));

        // 3D → 2D projection with tilt
        const x3d = Math.cos(p.theta) * p.r;
        const y3d = Math.sin(p.theta) * p.r * TILT;
        const z3d = Math.sin(p.theta) * p.r * Math.cos(TILT); // depth
        const px = cx + x3d;
        const py = cy + y3d;

        // Only draw front-facing (or with transparency based on depth)
        const depthAlpha = z3d > 0 ? p.alpha : p.alpha * (0.15 + 0.85 * ((z3d + p.r) / (p.r * 2)));
        const sizeMod = 1 + (z3d > 0 ? 0.3 : -0.15);

        if (p.r < PHOTON_R * 0.8) continue; // hide inside photon sphere

        // Color gradient: hot near edge → cooler further out
        const tempFactor = Math.max(0, 1 - (p.r - 28) / 100);
        const cr = Math.floor(lerp(200, 255, tempFactor));
        const cg = Math.floor(lerp(70, 140, tempFactor));
        const cb = Math.floor(lerp(30, 50, tempFactor));

        // Glow
        const gr = ctx.createRadialGradient(px, py, 0, px, py, p.size * sizeMod * 4);
        gr.addColorStop(0, `rgba(${cr},${cg},${cb},${depthAlpha})`);
        gr.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(px, py, p.size * sizeMod * 4, 0, Math.PI * 2);
        ctx.fill();

        // Core dot
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${Math.min(1, depthAlpha * 1.3)})`;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.3, p.size * sizeMod), 0, Math.PI * 2);
        ctx.fill();
      }

      // ════════════════════════════════════════════════════
      // PHOTON SPHERE — bright unstable orbit at 1.5 Rs
      // ════════════════════════════════════════════════════
      const photonPulse = 0.88 + Math.sin(t * 2.5) * 0.12;

      // Outer photon ring — tilted ellipse
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, TILT);
      ctx.rotate(t * 0.15);

      // Thick glowing ring
      const photonGrad = ctx.createRadialGradient(0, 0, PHOTON_R - 3, 0, 0, PHOTON_R + 6);
      photonGrad.addColorStop(0, "rgba(220,100,50,0)");
      photonGrad.addColorStop(0.4, `rgba(240,140,60,${0.28 * photonPulse})`);
      photonGrad.addColorStop(0.6, `rgba(255,180,80,${0.45 * photonPulse})`);
      photonGrad.addColorStop(0.8, `rgba(240,120,50,${0.25 * photonPulse})`);
      photonGrad.addColorStop(1, "rgba(200,80,30,0)");

      ctx.strokeStyle = photonGrad;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, PHOTON_R, 0, Math.PI * 2);
      ctx.stroke();

      // Thin sharp core line of photon sphere
      ctx.strokeStyle = `rgba(255,200,120,${0.5 * photonPulse})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();

      // Photon sphere tech tick marks
      for (let ti = 0; ti < 32; ti++) {
        const ta = (ti / 32) * Math.PI * 2 + t * 0.25;
        const tx = cx + Math.cos(ta) * PHOTON_R;
        const ty = cy + Math.sin(ta) * PHOTON_R * TILT;
        const tickLen = 2 + (ti % 4 === 0 ? 2 : 0);
        const dx = Math.cos(ta + Math.PI * 2) * tickLen;
        const dy = Math.sin(ta + Math.PI * 2) * tickLen * TILT;
        ctx.globalAlpha = 0.2 + (ti % 4 === 0 ? 0.15 : 0);
        ctx.strokeStyle = "rgba(255,180,100,0.8)";
        ctx.lineWidth = ti % 4 === 0 ? 0.8 : 0.35;
        ctx.beginPath();
        ctx.moveTo(tx - dx * 0.5, ty - dy * 0.5);
        ctx.lineTo(tx + dx * 0.5, ty + dy * 0.5);
        ctx.stroke();
      }

      // ════════════════════════════════════════════════════
      // EVENT HORIZON — absolute blackness at center
      // ════════════════════════════════════════════════════
      // Event horizon edge glow (gravitational lensing effect)
      const ehEdgeGlow = ctx.createRadialGradient(cx, cy, RS * 0.7, cx, cy, RS * 2.2);
      ehEdgeGlow.addColorStop(0, "rgba(0,0,0,1)");
      ehEdgeGlow.addColorStop(0.5, "rgba(5,2,2,0.98)");
      ehEdgeGlow.addColorStop(0.72, `rgba(40,15,8,${0.35 + Math.sin(t * 3) * 0.08})`);
      ehEdgeGlow.addColorStop(0.88, `rgba(100,40,20,${0.12 + Math.sin(t * 2.2) * 0.05})`);
      ehEdgeGlow.addColorStop(1, "rgba(60,25,12,0)");

      ctx.fillStyle = ehEdgeGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, RS * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Pure black core
      ctx.fillStyle = "#000000";
      ctx.beginPath();
      ctx.arc(cx, cy, RS, 0, Math.PI * 2);
      ctx.fill();

      // Subtle event horizon ring indicator
      ctx.globalAlpha = 0.12 + Math.sin(t * 1.8) * 0.05;
      ctx.strokeStyle = "rgba(255,150,80,0.6)";
      ctx.lineWidth = 0.5;
      ctx.setLineDash([1, 4]);
      ctx.lineDashOffset = -t * 8;
      ctx.beginPath();
      ctx.arc(cx, cy, RS + 1.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // ════════════════════════════════════════════════════
      // FIELD LINE TRACER PARTICS — small dots flowing along field lines
      // ════════════════════════════════════════════════════
      for (const fp of fieldParticlesRef.current) {
        fp.dist -= fp.speed * 0.4;
        if (fp.dist < PHOTON_R * 0.95) {
          fp.dist = 35 + Math.random() * 90;
        }

        const spiralAngle = fp.angle + lerp(2.5, 4.5, 1 - (fp.dist - 28) / (MAX_FIELD_DIST - 28)) * Math.PI * 2 + t * 0.15;
        const fx = cx + Math.cos(spiralAngle) * fp.dist;
        const fy = cy + Math.sin(spiralAngle) * fp.dist * 0.58;

        // Store trail point
        fp.trail.push({ x: fx, y: fy });
        if (fp.trail.length > 8) fp.trail.shift();

        // Draw trail
        if (fp.trail.length >= 2) {
          ctx.globalAlpha = 0.08;
          ctx.strokeStyle = "rgba(200,100,50,0.5)";
          ctx.lineWidth = 0.4;
          ctx.beginPath();
          ctx.moveTo(fp.trail[0].x, fp.trail[0].y);
          for (let ti = 1; ti < fp.trail.length; ti++) {
            ctx.globalAlpha = 0.03 + (ti / fp.trail.length) * 0.1;
            ctx.lineTo(fp.trail[ti].x, fp.trail[ti].y);
          }
          ctx.stroke();
        }

        // Particle head
        ctx.globalAlpha = 0.4;
        ctx.fillStyle = "rgba(255,180,100,0.8)";
        ctx.beginPath();
        ctx.arc(fx, fy, 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // ════════════════════════════════════════════════════
      // OUTER REFERENCE RINGS — subtle orbital guides
      // ════════════════════════════════════════════════════
      [55, 80, 105].forEach((r, idx) => {
        ctx.globalAlpha = 0.04 + idx * 0.01;
        ctx.strokeStyle = "rgba(200,100,60,0.4)";
        ctx.lineWidth = 0.3;
        ctx.setLineDash([1, 8 + idx * 3]);
        ctx.lineDashOffset = t * (3 + idx * 2) * (idx % 2 === 0 ? 1 : -1);
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, r * TILT, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      animRef.current = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{
        width,
        height,
        display: "block",
        borderRadius: "12px",
        background: "radial-gradient(ellipse at 50% 52%, rgba(25,8,5,0.5), rgba(8,3,3,0.95))",
      }}
    />
  );
}
