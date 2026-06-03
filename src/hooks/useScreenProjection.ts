import { useEffect, useState, useCallback } from "react";
import { getVisibleLabels } from "../engine/InteractionManager";
import type { CameraSetup } from "../engine/CameraController";
import { starSystems, StarSystemEntry } from "../data/starSystems";

export interface VisibleLabel {
  entry: StarSystemEntry;
  screenPosition: { x: number; y: number };
  distance: number;
}

interface UseScreenProjectionResult {
  visibleLabels: VisibleLabel[];
  coreScreen: { x: number; y: number };
  coreLabel: VisibleLabel | null;
}

/**
 * Hook: project 3D star positions to 2D screen coordinates
 * for label overlay rendering. Updates on each animation frame.
 */
export function useScreenProjection(
  cameraRef: React.MutableRefObject<CameraSetup | null>,
  active: boolean,
  galaxyRotation: number
): UseScreenProjectionResult {
  const [visibleLabels, setVisibleLabels] = useState<VisibleLabel[]>([]);
  const [coreLabel, setCoreLabel] = useState<VisibleLabel | null>(null);
  const [coreScreen, setCoreScreen] = useState<{ x: number; y: number }>({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  });

  const update = useCallback(() => {
    if (!cameraRef.current || !active) {
      setVisibleLabels([]);
      return;
    }

    const camera = cameraRef.current;
    const result = getVisibleLabels(camera, galaxyRotation);
    setVisibleLabels(result.labels);
    setCoreScreen(result.coreScreen);
    setCoreLabel(result.coreLabel);
  }, [cameraRef, active, galaxyRotation]);

  useEffect(() => {
    if (!active) {
      setVisibleLabels([]);
      return;
    }

    let rafId: number;
    const loop = () => {
      update();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(rafId);
  }, [update, active]);

  return { visibleLabels, coreScreen, coreLabel };
}
