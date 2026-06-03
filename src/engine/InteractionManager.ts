import * as THREE from "three";
import { starSystems, StarSystemEntry } from "../data/starSystems";
import { CameraSetup } from "./CameraController";

export interface VisibleLabel {
  entry: StarSystemEntry;
  screenPosition: { x: number; y: number };
  distance: number;
}

export interface ProjectionResult {
  labels: VisibleLabel[];
  coreScreen: { x: number; y: number };
  coreLabel: VisibleLabel;
}

/**
 * Get visible star labels with correct 3D-to-2D projection.
 * Labels are positioned based on their actual 3D coordinates in the galaxy,
 * projected to screen space. Overlapping labels are filtered out.
 */
export function getVisibleLabels(
  camera: CameraSetup,
  galaxyRotation: number
): ProjectionResult {
  const candidates: Array<VisibleLabel & { rawX: number; rawY: number }> = [];
  const cam = camera.camera;
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  // Min screen distance between labels (pixels) to prevent overlap
  const MIN_LABEL_SPACING = 120;

  // Project the galactic core (origin) to screen coordinates
  const coreWorld = new THREE.Vector3(0, 0, 0);
  const coreNdc = coreWorld.clone().project(cam);
  const coreScreenX = (coreNdc.x * 0.5 + 0.5) * screenWidth;
  const coreScreenY = (-coreNdc.y * 0.5 + 0.5) * screenHeight;

  for (const entry of starSystems) {
    // Compute actual 3D position including galaxy rotation
    const adjustedAngle = entry.angle + galaxyRotation;
    const starPos = new THREE.Vector3(
      entry.distance * Math.cos(adjustedAngle),
      entry.distance * Math.sin(adjustedAngle),
      0
    );

    // Project to normalized device coordinates (-1 to +1)
    const ndcPos = starPos.clone();
    ndcPos.project(cam);

    // Check if in front of camera and within view frustum
    if (ndcPos.z > 1 || ndcPos.z < -1) continue;
    if (Math.abs(ndcPos.x) > 1.2 || Math.abs(ndcPos.y) > 1.2) continue;

    // Convert NDC to pixel coordinates
    const screenX = (ndcPos.x * 0.5 + 0.5) * screenWidth;
    const screenY = (-ndcPos.y * 0.5 + 0.5) * screenHeight;

    // Only show labels that are on screen (with some margin)
    if (screenX < -50 || screenX > screenWidth + 50) continue;
    if (screenY < -50 || screenY > screenHeight + 50) continue;

    // Distance-based visibility: closer labels are more likely to be shown
    const dist = starPos.length();

    candidates.push({
      entry,
      screenPosition: { x: screenX, y: screenY },
      distance: dist,
      rawX: screenX,
      rawY: screenY,
    });
  }

  // Sort by distance (closer first for priority)
  candidates.sort((a, b) => a.distance - b.distance);

  // Greedy filter: pick non-overlapping labels
  // Special labels (solar system etc.) are always shown
  const selected: typeof candidates = [];
  for (const candidate of candidates) {
    if (candidate.entry.isSpecial === "solar") {
      // Always show solar system — skip overlap check
      selected.push(candidate);
      continue;
    }
    let overlaps = false;
    for (const sel of selected) {
      const dx = candidate.rawX - sel.rawX;
      const dy = candidate.rawY - sel.rawY;
      if (Math.sqrt(dx * dx + dy * dy) < MIN_LABEL_SPACING) {
        overlaps = true;
        break;
      }
    }
    if (!overlaps) {
      selected.push(candidate);
    }
  }

  // Galactic Core special entry (always visible when galaxy is visible)
  const galacticCoreEntry: StarSystemEntry = {
    id: "galactic-core",
    name: "Galactic Core",
    nameCN: "银核",
    angle: 0,
    distance: 0,
    armIndex: -1,
    type: "Supermassive Black Hole",
    description:
      "The Galactic Center is the rotational center of the Milky Way, home to Sagittarius A* — a supermassive black hole with a mass of approximately 4.3 million solar masses. Surrounded by dense star clusters, gas clouds, and intense radiation, it is one of the most energetic regions in our galaxy.",
    isSpecial: "core",
  };

  const coreLabel: VisibleLabel = {
    entry: galacticCoreEntry,
    screenPosition: { x: coreScreenX, y: coreScreenY },
    distance: 0,
  };

  return {
    labels: selected.map(({ entry, screenPosition, distance }) => ({
      entry,
      screenPosition,
      distance,
    })),
    coreScreen: { x: coreScreenX, y: coreScreenY },
    coreLabel,
  };
}
