import { useEffect, useRef } from "react";
import * as THREE from "three";
import { getStarSystemData, type AsteroidBelt } from "../../data/planetData";
import { getStarSystemInfo } from "../../data/scienceArticles";

interface StarSystemViewProps {
  starId: string;
  visible?: boolean;
  lang?: "zh" | "en";
  onPlanetClick?: (planetId: string) => void;
  onStarClick?: () => void;
}

// ── Shared circular glow texture (prevents square-shaped particles) ──
let _starCurtainTexture: THREE.CanvasTexture | null = null;
function getStarCurtainTexture(): THREE.CanvasTexture {
  if (_starCurtainTexture) return _starCurtainTexture;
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
  _starCurtainTexture = new THREE.CanvasTexture(canvas);
  _starCurtainTexture.needsUpdate = true;
  return _starCurtainTexture;
}

// ── Dense star curtain background (all particles behind origin, circular glow) ──
function createStarCurtain(dotCount: number): THREE.Points {
  const positions = new Float32Array(dotCount * 3);
  const colors = new Float32Array(dotCount * 3);
  // Camera at (0,4,14) → place all stars behind origin: z in [-55, -10]
  const spreadXZ = 90;
  const spreadY = 63;
  const zMin = -55;
  const zMax = -10;
  for (let i = 0; i < dotCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * spreadXZ;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
    positions[i * 3 + 2] = zMin + Math.random() * (zMax - zMin);
    const temp = 0.3 + Math.random() * 0.7;
    colors[i * 3] = temp * (0.8 + Math.random() * 0.2);
    colors[i * 3 + 1] = temp * (0.75 + Math.random() * 0.2);
    colors[i * 3 + 2] = temp * (0.7 + Math.random() * 0.3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.08,
    map: getStarCurtainTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.Points(geo, mat);
}

// ── Constellation background data ──
function createConstellationField(
  radius: number,
  dotCount: number,
  lineCount: number
): { dots: THREE.Points; lines: THREE.LineSegments } {
  const dotPositions = new Float32Array(dotCount * 3);
  const dotColors = new Float32Array(dotCount * 3);
  for (let i = 0; i < dotCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = radius * (0.4 + Math.random() * 1.0);
    dotPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    dotPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    dotPositions[i * 3 + 2] = r * Math.cos(phi);
    const brightness = 0.15 + Math.random() * 0.35;
    dotColors[i * 3] = brightness;
    dotColors[i * 3 + 1] = brightness;
    dotColors[i * 3 + 2] = brightness;
  }
  const dotGeo = new THREE.BufferGeometry();
  dotGeo.setAttribute("position", new THREE.BufferAttribute(dotPositions, 3));
  dotGeo.setAttribute("color", new THREE.BufferAttribute(dotColors, 3));
  const dotMat = new THREE.PointsMaterial({
    size: 0.015,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
  });
  const dots = new THREE.Points(dotGeo, dotMat);

  const linePositions: number[] = [];
  for (let i = 0; i < lineCount; i++) {
    const startIdx = Math.floor(Math.random() * dotCount);
    let endIdx = Math.floor(Math.random() * dotCount);
    while (endIdx === startIdx) endIdx = Math.floor(Math.random() * dotCount);
    linePositions.push(
      dotPositions[startIdx * 3], dotPositions[startIdx * 3 + 1], dotPositions[startIdx * 3 + 2],
      dotPositions[endIdx * 3], dotPositions[endIdx * 3 + 1], dotPositions[endIdx * 3 + 2]
    );
  }
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x445566,
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
  });
  const lines = new THREE.LineSegments(lineGeo, lineMat);

  return { dots, lines };
}

// ── Wireframe star sphere (points + edges) ──
function createWireframeStar(
  size: number,
  color: string,
  detail: number = 2
): { group: THREE.Group; points: THREE.Points; wires: THREE.LineSegments; coreMesh: THREE.Mesh } {
  const group = new THREE.Group();
  const geo = new THREE.IcosahedronGeometry(size, detail);

  const ptsMat = new THREE.PointsMaterial({
    color: new THREE.Color(color),
    size: 0.04,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  const pts = new THREE.Points(geo.clone(), ptsMat);
  group.add(pts);

  const wireGeo = new THREE.WireframeGeometry(geo);
  const wireMat = new THREE.LineBasicMaterial({
    color: new THREE.Color(color),
    transparent: true,
    opacity: 0.25,
    depthWrite: false,
  });
  const wires = new THREE.LineSegments(wireGeo, wireMat);
  group.add(wires);

  const coreGeo = new THREE.IcosahedronGeometry(size * 0.35, 1);
  const coreMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(color),
    transparent: true,
    opacity: 0.08,
    depthWrite: false,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  group.add(coreMesh);

  return { group, points: pts, wires, coreMesh };
}

// ── Orbit ring (solid thin line for technical blueprint look) ──
function createOrbitRing(radius: number): { line: THREE.Line; material: THREE.LineBasicMaterial } {
  const segments = 256;
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({
    color: 0x889aab,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const line = new THREE.Line(geo, mat);
  return { line, material: mat };
}

// ── Orbit tick markers (small radial ticks on the ring) ──
function createOrbitTicks(radius: number, tickCount: number): THREE.LineSegments {
  const pts: number[] = [];
  const tickLen = radius * 0.035;
  for (let i = 0; i < tickCount; i++) {
    const angle = (i / tickCount) * Math.PI * 2;
    const cx = Math.cos(angle) * radius;
    const cy = Math.sin(angle) * radius;
    const dx = Math.cos(angle) * tickLen;
    const dy = Math.sin(angle) * tickLen;
    // Outer tick
    pts.push(cx, cy, 0, cx + dx, cy + dy, 0);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  const mat = new THREE.LineBasicMaterial({
    color: 0x667788,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  return new THREE.LineSegments(geo, mat);
}

// ── Asteroid belt ring (random particles in a donut) ──
function createAsteroidBelt(belt: AsteroidBelt): THREE.Points {
  const count = belt.particleCount;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const baseColor = new THREE.Color(belt.color);

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    // Bias towards inner edge (more realistic distribution)
    const t = Math.random();
    const radius = belt.innerRadius + (belt.outerRadius - belt.innerRadius) * Math.pow(t, 0.7);
    // Thin vertical spread
    const spreadY = (belt.outerRadius - belt.innerRadius) * 0.06;
    const y = (Math.random() - 0.5) * spreadY;
    // Add some scatter in the radial plane (not perfectly in-plane)
    const scatterZ = (belt.outerRadius - belt.innerRadius) * 0.04;
    const z = (Math.random() - 0.5) * scatterZ;
    // Vary color slightly
    const brightness = 0.5 + Math.random() * 0.5;
    positions[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 0.1;
    positions[i * 3 + 1] = Math.sin(angle) * radius + (Math.random() - 0.5) * 0.1;
    positions[i * 3 + 2] = z;
    // Small random Z displacement for 3D feel
    positions[i * 3 + 2] = y; // use Y for depth (Z towards camera)
    colors[i * 3] = baseColor.r * brightness;
    colors[i * 3 + 1] = baseColor.g * brightness;
    colors[i * 3 + 2] = baseColor.b * brightness;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.04,
    vertexColors: true,
    transparent: true,
    opacity: belt.opacity ?? 0.3,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.Points(geo, mat);
}

// ── Planet marker (circle outline + center dot) ──
function createPlanetMarker(
  size: number,
  color: string
): { group: THREE.Group; ring: THREE.Mesh; dot: THREE.Mesh; fill: THREE.Mesh } {
  const group = new THREE.Group();

  const ringGeo = new THREE.RingGeometry(size * 0.9, size, 48);
  const ringMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(color),
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  group.add(ring);

  const fillGeo = new THREE.CircleGeometry(size * 0.7, 32);
  const fillMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(color),
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const fill = new THREE.Mesh(fillGeo, fillMat);
  group.add(fill);

  const dotGeo = new THREE.CircleGeometry(size * 0.18, 16);
  const dotMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const dot = new THREE.Mesh(dotGeo, dotMat);
  group.add(dot);

  return { group, ring, dot, fill };
}

// ── Moon marker (tiny dot orbiting planet) ──
function createMoonMarker(parentPlanetSize: number): { group: THREE.Group; dot: THREE.Mesh } {
  const group = new THREE.Group();
  const moonSize = parentPlanetSize * 0.14;
  const dotGeo = new THREE.CircleGeometry(moonSize, 12);
  const dotMat = new THREE.MeshBasicMaterial({
    color: 0xcccccc,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const dot = new THREE.Mesh(dotGeo, dotMat);
  group.add(dot);

  // Subtle moon orbit ring
  const orbitRadius = parentPlanetSize * 1.0;
  const orbitGeo = new THREE.RingGeometry(orbitRadius * 0.95, orbitRadius * 1.05, 32);
  const orbitMat = new THREE.MeshBasicMaterial({
    color: 0x8899aa,
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
  orbitRing.position.z = -0.001;
  group.add(orbitRing);

  // Position moon on orbit
  dot.position.x = orbitRadius;
  dot.position.z = 0.001;

  return { group, dot };
}

// ── Radial grid lines ──
function createRadialGrid(maxRadius: number, count: number): { group: THREE.Group; lines: THREE.Line[] } {
  const group = new THREE.Group();
  const lines: THREE.Line[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const pts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(Math.cos(angle) * maxRadius, Math.sin(angle) * maxRadius, 0),
    ];
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: 0x556677,
      transparent: true,
      opacity: 0.15,
      depthWrite: false,
    });
    const line = new THREE.Line(geo, mat);
    group.add(line);
    lines.push(line);
  }
  return { group, lines };
}

export default function StarSystemView({ starId, visible = true, lang = "zh", onPlanetClick, onStarClick }: StarSystemViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const onPlanetClickRef = useRef(onPlanetClick);
  const onStarClickRef = useRef(onStarClick);
  const langRef = useRef(lang);

  // Keep callback ref updated
  useEffect(() => {
    onPlanetClickRef.current = onPlanetClick;
  }, [onPlanetClick]);
  useEffect(() => {
    onStarClickRef.current = onStarClick;
  }, [onStarClick]);
  useEffect(() => {
    langRef.current = lang;
  }, [lang]);
  const sceneDataRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    starGroup: THREE.Group;
    starPoints: THREE.Points;
    starWires: THREE.LineSegments;
    starCoreMesh: THREE.Mesh;
    starBaseSize: number;
    orbitLines: Array<{ line: THREE.Line; material: THREE.LineBasicMaterial; radius: number }>;
    planetObjects: Array<{
      group: THREE.Group;
      ring: THREE.Mesh;
      dot: THREE.Mesh;
      fill: THREE.Mesh;
      orbitRadius: number;
      angle: number;
      speed: number;
      name: string;
      nameCN: string;
      distanceAU: number;
      id: string;
    }>;
    moonObjects: Array<{
      group: THREE.Group;
      dot: THREE.Mesh;
      parentPlanet: THREE.Group;
      orbitRadius: number;
      angle: number;
      speed: number;
    }>;
    bgDots: THREE.Points;
    bgLines: THREE.LineSegments;
    radialLines: THREE.Line[];
    asteroidBelts: Array<{ points: THREE.Points; belt: AsteroidBelt }>;
    animationId: number;
    startTime: number;
    lastTime: number;
    opacity: number;
    targetOpacity: number;
    assembleProgress: number;
    targetAssemble: number;
  } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const systemData = getStarSystemData(starId);
    if (!systemData) return;

    const starColor = systemData.starColor;

    // ── Renderer ──
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Ensure canvas fills container (for proper hit detection)
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.top = "0";
    renderer.domElement.style.left = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    // ── Planet click detection (screen-space proximity, on container div) ──
    const handleContainerClick = (e: MouseEvent) => {
      if (!sceneDataRef.current) return;
      const sd = sceneDataRef.current;
      if (sd.targetOpacity < 0.6) return;

      const threshold = 45;
      let minDist = Infinity;
      let nearestId: string | null = null;

      // Check proximity to planets
      for (const pObj of sd.planetObjects) {
        const pos = pObj.group.position.clone();
        pos.project(sd.camera);
        if (pos.z > 1) continue;

        const sx = (pos.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-pos.y * 0.5 + 0.5) * window.innerHeight;
        const dx = e.clientX - sx;
        const dy = e.clientY - sy;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < minDist && dist < threshold) {
          minDist = dist;
          nearestId = pObj.id;
        }
      }

      // Check proximity to central star (at origin, projected to screen center)
      const starPos = new THREE.Vector3(0, 0, 0);
      starPos.project(sd.camera);
      if (starPos.z < 1) {
        const sx = (starPos.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-starPos.y * 0.5 + 0.5) * window.innerHeight;
        const dx = e.clientX - sx;
        const dy = e.clientY - sy;
        const starDist = Math.sqrt(dx * dx + dy * dy);
        const starThreshold = 55;
        if (starDist < starThreshold && (!nearestId || starDist < minDist)) {
          // Clicked on the central star
          onStarClickRef.current?.();
          return;
        }
      }

      if (nearestId && onPlanetClickRef.current) {
        onPlanetClickRef.current(nearestId);
      }
    };

    // Always add listener on container (more reliable than canvas)
    container.addEventListener("click", handleContainerClick);
    renderer.domElement.style.cursor = "pointer";

    // ── Scene + Camera ──
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 200);
    camera.position.set(0, 4, 14);
    camera.lookAt(0, 0, 0);

    // ── Dense background star curtain ── (always visible, independent backdrop)
    const starCurtain = createStarCurtain(8000);
    scene.add(starCurtain);

    // ── Constellation background ──
    const { dots: bgDots, lines: bgLines } = createConstellationField(30, 400, 60);
    scene.add(bgDots);
    scene.add(bgLines);

    // ── Wireframe Star ──
    const starSize = systemData.planets.length > 0 ? 0.8 : 1.0;
    const { group: starGroup, points: starPoints, wires: starWires, coreMesh: starCoreMesh } =
      createWireframeStar(starSize, starColor, 2);
    scene.add(starGroup);

    // ── Radial grid (subtle) ──
    let radialLines: THREE.Line[] = [];
    if (systemData.planets.length > 0) {
      const maxOrbit = Math.max(...systemData.planets.map(p => p.orbitRadius)) * 1.15;
      const radialGrid = createRadialGrid(maxOrbit, 24);
      scene.add(radialGrid.group);
      radialLines = radialGrid.lines;
    }

    // ── Orbit rings + planet markers ──
    const orbitLines: Array<{ line: THREE.Line; material: THREE.LineBasicMaterial; radius: number }> = [];
    const planetObjects: Array<{
      group: THREE.Group;
      ring: THREE.Mesh;
      dot: THREE.Mesh;
      fill: THREE.Mesh;
      orbitRadius: number;
      angle: number;
      speed: number;
      name: string;
      nameCN: string;
      distanceAU: number;
    }> = [];
    const moonObjects: Array<{
      group: THREE.Group;
      dot: THREE.Mesh;
      parentPlanet: THREE.Group;
      orbitRadius: number;
      angle: number;
      speed: number;
    }> = [];

    for (const planet of systemData.planets) {
      const orbitR = planet.orbitRadius * 0.85;
      const pSize = 0.12 + planet.size * 0.08;

      // Orbit ring (dashed)
      const { line: ringLine, material: ringMat } = createOrbitRing(orbitR);
      scene.add(ringLine);
      orbitLines.push({ line: ringLine, material: ringMat, radius: orbitR });

      // Orbit tick marks
      const ticks = createOrbitTicks(orbitR, 36);
      scene.add(ticks);

      // Planet marker
      const { group: pGroup, ring: pRing, dot: pDot, fill: pFill } = createPlanetMarker(pSize, planet.color);
      pGroup.position.set(orbitR, 0, 0);
      scene.add(pGroup);

      planetObjects.push({
        group: pGroup,
        ring: pRing,
        dot: pDot,
        fill: pFill,
        orbitRadius: orbitR,
        angle: Math.random() * Math.PI * 2,
        speed: Math.min(planet.orbitSpeed, 1.5) * 0.25,
        name: planet.name,
        nameCN: planet.nameCN,
        distanceAU: planet.distanceAU,
        id: planet.id,
      });

      // Saturn-like ring indicator
      if (planet.hasRings) {
        const satRingGeo = new THREE.RingGeometry(pSize * 1.4, pSize * 1.8, 48);
        const satRingMat = new THREE.MeshBasicMaterial({
          color: planet.color,
          transparent: true,
          opacity: 0.2,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        const satRing = new THREE.Mesh(satRingGeo, satRingMat);
        satRing.rotation.x = Math.PI / 2.5;
        pGroup.add(satRing);
      }

      // Moon markers for planets with moons
      const moonCount = planet.moons;
      for (let m = 0; m < Math.min(moonCount, 4); m++) {
        const { group: mGroup, dot: mDot } = createMoonMarker(pSize);
        mGroup.position.z = 0.001;
        pGroup.add(mGroup);
        moonObjects.push({
          group: mGroup,
          dot: mDot,
          parentPlanet: pGroup,
          orbitRadius: pSize * 1.0,
          angle: m * (Math.PI * 2 / Math.min(moonCount, 4)),
          speed: 1.5 + Math.random() * 2.0,
        });
      }
    }

    // ── Asteroid belts ──
    const asteroidBelts: Array<{ points: THREE.Points; belt: AsteroidBelt }> = [];
    if (systemData.asteroidBelts) {
      for (const belt of systemData.asteroidBelts) {
        const beltPoints = createAsteroidBelt(belt);
        scene.add(beltPoints);
        asteroidBelts.push({ points: beltPoints, belt });
      }
    }

    // ── Scene data ──
    const sceneData = {
      renderer, scene, camera,
      starGroup, starPoints, starWires, starCoreMesh, starBaseSize: starSize,
      orbitLines, planetObjects, moonObjects,
      bgDots, bgLines, radialLines, starCurtain, asteroidBelts,
      animationId: 0,
      startTime: performance.now(),
      lastTime: performance.now(),
      opacity: 0,
      targetOpacity: 1,
      assembleProgress: 0,
      targetAssemble: 1,
    };
    sceneDataRef.current = sceneData;

    // ── Animation loop ──
    const animate = () => {
      sceneData.animationId = requestAnimationFrame(animate);

      const now = performance.now();
      let dt = now - sceneData.lastTime;
      if (dt > 100) dt = 16;
      sceneData.lastTime = now;
      const totalSec = (now - sceneData.startTime) * 0.001;

      // Smooth opacity + assemble — faster when disassembling (return) vs assembling (entry)
      const isDisassembling = sceneData.targetOpacity < sceneData.opacity;
      const animSpeed = isDisassembling ? 3.5 : 1.2;
      sceneData.opacity += (sceneData.targetOpacity - sceneData.opacity) * Math.min(animSpeed * dt * 0.001, 1);
      sceneData.assembleProgress += (sceneData.targetAssemble - sceneData.assembleProgress) * Math.min(animSpeed * dt * 0.001, 1);

      const opa = sceneData.opacity;
      const asm = sceneData.assembleProgress;
      // Ease-out curve for assembly
      const easeAsm = 1 - Math.pow(1 - asm, 3);

      if (opa < 0.003) {
        renderer.render(scene, camera);
        return;
      }

      // ── Assembly animation ──
      // Star: starts large (scattered) → shrinks to normal
      const starScale = 1 + (1 - easeAsm) * 1.5;
      starGroup.scale.setScalar(starScale);
      // Star rotation (slow + faster at beginning)
      starGroup.rotation.x = totalSec * 0.12;
      starGroup.rotation.y = totalSec * 0.18;
      // Subtle pulse
      const pulse = 1 + Math.sin(totalSec * 0.8) * 0.04 * easeAsm;
      starGroup.scale.setScalar(starScale * pulse);

      // Star opacity
      (starPoints.material as THREE.PointsMaterial).opacity = 0.9 * opa * easeAsm;
      (starWires.material as THREE.LineBasicMaterial).opacity = 0.25 * opa * easeAsm;
      (starCoreMesh.material as THREE.MeshBasicMaterial).opacity = 0.08 * opa * easeAsm;

      // Orbits + Planets: synced animation — planets stay ON their orbit rings
      const dtSec = dt * 0.001;
      orbitLines.forEach((orbit, idx) => {
        const planet = planetObjects[idx];
        const stagger = 0.7 + (idx / Math.max(orbitLines.length - 1, 1)) * 0.3;
        const orbitAsm = easeAsm * stagger;
        const orbitScale = 1 + (1 - orbitAsm) * 0.5;

        // Orbit ring: expand → shrink
        orbit.line.scale.setScalar(orbitScale);
        orbit.material.opacity = 0.42 * opa * orbitAsm;

        // Planet on this orbit: uses the SAME orbitScale for position
        if (planet) {
          planet.angle += planet.speed * dtSec * easeAsm;
          const currentR = planet.orbitRadius * orbitScale;
          planet.group.position.x = Math.cos(planet.angle) * currentR;
          planet.group.position.y = Math.sin(planet.angle) * currentR;
          planet.group.rotation.z = -planet.angle;

          const pScale = 0.3 + easeAsm * 0.7;
          planet.group.scale.setScalar(pScale);
          const pOpa = opa * easeAsm;
          (planet.ring.material as THREE.MeshBasicMaterial).opacity = 0.55 * pOpa;
          (planet.fill.material as THREE.MeshBasicMaterial).opacity = 0.12 * pOpa;
          (planet.dot.material as THREE.MeshBasicMaterial).opacity = 0.8 * pOpa;
        }
      });

      // Background star curtain: always visible, slow drift
      (starCurtain.material as THREE.PointsMaterial).opacity = 0.75 * opa;
      starCurtain.rotation.y += dt * 0.00003;
      starCurtain.rotation.x += dt * 0.00001;

      // Background constellation: fade in
      (bgDots.material as THREE.PointsMaterial).opacity = 0.6 * opa * easeAsm;
      (bgLines.material as THREE.LineBasicMaterial).opacity = 0.12 * opa * easeAsm;

      // Radial lines: fade in
      for (const rLine of radialLines) {
        (rLine.material as THREE.LineBasicMaterial).opacity = 0.15 * opa * easeAsm;
      }

      // Moon animation: orbit around their parent planets
      for (const moon of moonObjects) {
        moon.angle += moon.speed * dtSec * easeAsm;
        moon.dot.position.x = Math.cos(moon.angle) * moon.orbitRadius;
        moon.dot.position.y = Math.sin(moon.angle) * moon.orbitRadius;
        (moon.dot.material as THREE.MeshBasicMaterial).opacity = 0.7 * opa * easeAsm;
      }

      // Asteroid belts: gentle rotation, opacity synced
      for (const beltObj of asteroidBelts) {
        beltObj.points.rotation.z += dtSec * 0.02 * easeAsm;
        (beltObj.points.material as THREE.PointsMaterial).opacity =
          (beltObj.belt.opacity ?? 0.3) * opa * easeAsm;
      }

      renderer.render(scene, camera);
    };
    animate();

    // ── Resize handler ──
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    // ── Cleanup ──
    return () => {
      container.removeEventListener("click", handleContainerClick);
      cancelAnimationFrame(sceneData.animationId);
      window.removeEventListener("resize", onResize);

      renderer.dispose();
      renderer.domElement.remove();

      const disposeObj = (obj: THREE.Object3D) => {
        if (obj instanceof THREE.Points || obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach(m => m.dispose());
          } else {
            (obj.material as THREE.Material).dispose();
          }
        }
        while (obj.children.length > 0) {
          disposeObj(obj.children[0]);
          obj.remove(obj.children[0]);
        }
      };

      scene.traverse(disposeObj);
      sceneDataRef.current = null;
    };
  }, [starId]);

  // ── HTML overlay labels for planets + orbit lines ──
  useEffect(() => {
    if (!sceneDataRef.current || !labelsRef.current) return;

    const labelsEl = labelsRef.current;

    const updateLabels = () => {
      if (!sceneDataRef.current) return;
      const sd = sceneDataRef.current;

      const w = window.innerWidth;
      const h = window.innerHeight;

      let html = "";
      const isZh = langRef.current === "zh";

      // ── Orbit line labels (at 3 o'clock position of each ring) ──
      for (let i = 0; i < sd.orbitLines.length; i++) {
        const orbit = sd.orbitLines[i];
        // Place label at 3 o'clock (angle = 0) on the orbit ring
        const orbitPos = new THREE.Vector3(orbit.radius * orbit.line.scale.x, 0, 0);
        orbitPos.project(sd.camera);

        const ox = (orbitPos.x * 0.5 + 0.5) * w;
        const oy = (-orbitPos.y * 0.5 + 0.5) * h;

        if (orbitPos.z < 1 && ox > 0 && ox < w && oy > 0 && oy < h) {
          const orbitOpa = sd.opacity * sd.assembleProgress;
          const pObj = sd.planetObjects[i];
          const auText = pObj ? pObj.distanceAU.toFixed(1) : "";
          html += `
            <div style="
              position: absolute;
              left: ${ox}px;
              top: ${oy}px;
              transform: translate(12px, -50%);
              pointer-events: none;
              white-space: nowrap;
              opacity: ${orbitOpa * 0.75};
              transition: opacity 0.3s;
            ">
              <span style="
                font-family: 'Orbitron', monospace;
                font-size: 7px;
                letter-spacing: 0.12em;
                color: rgba(100,130,160,0.5);
                text-shadow: 0 0 4px rgba(80,120,160,0.25);
              ">${auText ? auText + " AU" : ""}</span>
            </div>`;
        }
      }

      // ── Central star label ──
      const starScreenPos = new THREE.Vector3(0, 0, 0);
      starScreenPos.project(sd.camera);
      if (starScreenPos.z < 1) {
        const sx = (starScreenPos.x * 0.5 + 0.5) * w;
        // Compute the screen-space bottom of the star model (accounting for current scale)
        const starRadius = sd.starBaseSize * sd.starGroup.scale.y;
        const starBottom = new THREE.Vector3(0, -starRadius, 0);
        starBottom.project(sd.camera);
        const syBottom = (-starBottom.y * 0.5 + 0.5) * h;
        const starLabelTop = syBottom + 12; // 12px padding below star model
        const starOpa = sd.opacity * sd.assembleProgress;
        const sysData = getStarSystemData(starId);
        const sysInfo = getStarSystemInfo(starId);
        // For solar system, use "Sun/太阳" instead of "Solar System/太阳系"
        const starLabelName = starId === "solar"
          ? (isZh ? "太阳" : "Sun")
          : (isZh
            ? (sysInfo?.nameCN || sysData?.starName || "")
            : (sysData?.starName || sysInfo?.name || ""));
        html += `
          <div style="
            position: absolute;
            left: ${sx}px;
            top: ${starLabelTop}px;
            transform: translateX(-50%);
            pointer-events: none;
            white-space: nowrap;
            opacity: ${starOpa * 0.9};
            transition: opacity 0.3s;
          ">
            <span style="
              font-family: ${isZh ? "'Noto Sans SC', sans-serif" : "'Orbitron', monospace"};
              font-size: ${isZh ? "14px" : "12px"};
              font-weight: 700;
              letter-spacing: ${isZh ? "0.08em" : "0.2em"};
              text-transform: ${isZh ? "none" : "uppercase"};
              color: rgba(255,180,120,0.75);
              text-shadow: 0 0 16px rgba(232,80,58,0.4), 0 0 32px rgba(220,60,30,0.15);
            ">${starLabelName}</span>
          </div>`;
      }

      // ── Planet labels ──
      for (const pObj of sd.planetObjects) {
        const pos = pObj.group.position.clone();
        pos.project(sd.camera);

        const x = (pos.x * 0.5 + 0.5) * w;
        const y = (-pos.y * 0.5 + 0.5) * h;

        if (pos.z < 1) {
          const labelOpa = sd.opacity * sd.assembleProgress;
          const labelName = isZh ? pObj.nameCN : pObj.name;
          const fontFamily = isZh ? "'Noto Sans SC', sans-serif" : "'Orbitron', monospace";
          const fontSize = isZh ? "11px" : "9px";
          const letterSpacing = isZh ? "0.05em" : "0.15em";
          const textTransform = isZh ? "none" : "uppercase";
          html += `
            <div style="
              position: absolute;
              left: ${x}px;
              top: ${y + 20}px;
              transform: translateX(-50%);
              pointer-events: none;
              white-space: nowrap;
              opacity: ${labelOpa * 0.8};
              transition: opacity 0.3s;
            ">
              <span style="
                font-family: ${fontFamily};
                font-size: ${fontSize};
                letter-spacing: ${letterSpacing};
                text-transform: ${textTransform};
                color: rgba(140,170,200,0.7);
                text-shadow: 0 0 8px rgba(100,150,200,0.3);
              ">${labelName}</span>
            </div>`;
        }
      }
      labelsEl.innerHTML = html;
    };

    const labelInterval = setInterval(updateLabels, 50);
    return () => {
      clearInterval(labelInterval);
      if (labelsEl) labelsEl.innerHTML = "";
    };
  }, []);

  // Target opacity/assemble driven by visible prop
  // Disassembly (visible→false) uses faster speed for snappy reverse
  useEffect(() => {
    if (sceneDataRef.current) {
      sceneDataRef.current.targetOpacity = visible ? 1 : 0;
      sceneDataRef.current.targetAssemble = visible ? 1 : 0;
      // Reset start time so animation lerps from current state
      if (!visible) {
        sceneDataRef.current.startTime = performance.now();
      }
    }
  }, [visible]);

  return (
    <div className="absolute inset-0 z-10" style={{ pointerEvents: visible ? "auto" : "none" }}>
      <div ref={containerRef} className="absolute inset-0" style={{ pointerEvents: visible ? "auto" : "none" }} />
      <div ref={labelsRef} className="absolute inset-0" style={{ pointerEvents: "none" }} />
    </div>
  );
}
