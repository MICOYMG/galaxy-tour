import { useState, useRef, useCallback } from "react";
import type { CameraSetup } from "./engine/CameraController";
import { useScreenProjection, VisibleLabel } from "./hooks/useScreenProjection";
import StarLabel from "./components/galaxy/StarLabel";
import GalaxyCanvas from "./components/galaxy/GalaxyCanvas";
import LoadingScreen from "./components/ui/LoadingScreen";
import InfoPanel from "./components/ui/InfoPanel";
import StarSystemView from "./components/starsystem/StarSystemView";
import RadarWidget from "./components/galaxy/RadarWidget";

type TransitionPhase = "idle" | "expanding" | "complete";

function App() {
  const [loading, setLoading] = useState(true);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>("idle");
  const [viewMode, setViewMode] = useState<"galaxy" | "starsystem">("galaxy");
  const [selectedStar, setSelectedStar] = useState<string | null>(null);
  const [galaxyRotation, setGalaxyRotation] = useState(0);
  const [isLabelHovered, setIsLabelHovered] = useState(false);
  const [starTransitioning, setStarTransitioning] = useState(false);
  const [starSystemVisible, setStarSystemVisible] = useState(true);
  const [reverseWarping, setReverseWarping] = useState(false);

  // Zoom animation states
  const [zoomToStarId, setZoomToStarId] = useState<string | null>(null);
  const [isZooming, setIsZooming] = useState(false);
  const [showBlur, setShowBlur] = useState(false);
  const [showPanel, setShowPanel] = useState(false);

  const cameraRef = useRef<CameraSetup | null>(null);

  // When user clicks the red dot on loading screen
  const handleEnterClick = useCallback(() => {
    setTransitionPhase("expanding");
  }, []);

  // Return to the initial idle screen (red dot) — with reverse warp animation
  const handleBackToStart = useCallback(() => {
    setShowBlur(false);
    setShowPanel(false);
    setIsLabelHovered(false);
    // Trigger reverse warp: galaxy contracts back, then LoadingScreen appears
    setReverseWarping(true);
  }, []);

  // Reverse warp finished → switch to idle state
  const handleReverseComplete = useCallback(() => {
    setReverseWarping(false);
    setTransitionPhase("idle");
    setLoading(true);
    setViewMode("galaxy");
    setSelectedStar(null);
    setZoomToStarId(null);
    setIsZooming(false);
  }, []);

  // Return to galaxy view from star system
  const handleBackFromStar = useCallback(() => {
    // Hide blur and panel immediately
    setShowBlur(false);
    setShowPanel(false);
    setIsLabelHovered(false);
    setStarTransitioning(true);

    // Start BOTH reverse animations simultaneously:
    // 1. GalaxyCanvas: reverse scatter + fade in
    // 2. StarSystemView: disassemble + fade out
    setZoomToStarId(null);
    setStarSystemVisible(false);

    // Wait for both animations to overlap smoothly (~1.6s)
    // then switch viewMode to unmount StarSystemView cleanly
    setTimeout(() => {
      setViewMode("galaxy");
      setSelectedStar(null);
      setIsZooming(false);
      setStarTransitioning(false);
      setStarSystemVisible(true); // reset for next entry
    }, 1600);
  }, []);

  // Galaxy has faded invisible → safe to switch to starsystem
  const handleGalaxyHidden = useCallback(() => {
    setIsLabelHovered(false); // Clear hover state
    setStarSystemVisible(true); // Reset for fresh entry animation
    // Switch view mode — StarSystemView will mount and fade in independently
    setViewMode("starsystem");
    // Show blur and panel
    requestAnimationFrame(() => {
      setShowBlur(true);
      setShowPanel(true);
      setStarTransitioning(false);
    });
    setIsZooming(false);
  }, []);

  // Zoom-out complete (after returning to galaxy)
  const handleZoomComplete = useCallback(() => {
    setStarTransitioning(false);
  }, []);

  // Warp complete → show galaxy UI
  const handleWarpComplete = useCallback(() => {
    setTransitionPhase("complete");
    setLoading(false);
  }, []);

  const { visibleLabels, coreScreen, coreLabel } = useScreenProjection(
    cameraRef,
    viewMode === "galaxy" && !loading,
    galaxyRotation
  );

  const handleCameraReady = useCallback((camera: CameraSetup) => {
    cameraRef.current = camera;
  }, []);

  const handleRotationUpdate = useCallback((rotation: number) => {
    setGalaxyRotation(rotation);
  }, []);

  const handleStarClick = useCallback(
    (starId: string) => {
      if (viewMode === "starsystem" || isZooming) return;
      setIsLabelHovered(false); // Clear lingering hover state
      setStarTransitioning(true);
      setSelectedStar(starId);
      setIsZooming(true);
      // Trigger zoom-in + fade-out in GalaxyCanvas
      setZoomToStarId(starId);
    },
    [viewMode, isZooming]
  );

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#080404]">
      {/* Galaxy canvas always mounted */}
      <GalaxyCanvas
        loading={loading}
        transitionPhase={transitionPhase}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onSelectStar={setSelectedStar}
        onCameraReady={handleCameraReady}
        onRotationUpdate={handleRotationUpdate}
        slowRotation={isLabelHovered || isZooming}
        zoomToStarId={zoomToStarId}
        onZoomComplete={handleZoomComplete}
        onGalaxyHidden={handleGalaxyHidden}
        reverseWarping={reverseWarping}
        onReverseComplete={handleReverseComplete}
        onWarpComplete={handleWarpComplete}
      />

      {/* Bloom overlay — fades in during starsystem mode */}
      {(isZooming || viewMode === "starsystem") && (
        <div
          className="absolute inset-0 z-[5] pointer-events-none transition-opacity duration-700"
          style={{
            backdropFilter: "blur(6px) brightness(0.65)",
            WebkitBackdropFilter: "blur(6px) brightness(0.65)",
            opacity: showBlur ? 1 : 0,
          }}
        />
      )}

      {/* Click-to-enter overlay */}
      {loading && (
        <LoadingScreen
          transitionPhase={transitionPhase}
          onEnterClick={handleEnterClick}
        />
      )}

      {/* UI elements shown after entry */}
      {!loading && (
        <>
          {/* Star labels (only galaxy mode, not during transition or reverse warp) */}
          {viewMode === "galaxy" && !isZooming && !starTransitioning && !reverseWarping &&
            <>
              {coreLabel && (
                <StarLabel
                  key="galactic-core"
                  label={coreLabel}
                  coreScreen={coreScreen}
                  onClick={handleStarClick}
                  onHoverChange={setIsLabelHovered}
                />
              )}
              {visibleLabels.map((label: VisibleLabel) => (
                <StarLabel
                  key={label.entry.id}
                  label={label}
                  coreScreen={coreScreen}
                  onClick={handleStarClick}
                  onHoverChange={setIsLabelHovered}
                />
              ))}
            </>}

          {/* Star System View — independent particle system (starsystem mode) */}
          {viewMode === "starsystem" && selectedStar && (
            <StarSystemView starId={selectedStar} visible={starSystemVisible} />
          )}

          {/* Galaxy name at top-center — hidden during reverse warp */}
          {viewMode === "galaxy" && !reverseWarping && (
            <div className="absolute top-0 left-0 right-0 z-20 pointer-events-none flex flex-col items-center pt-5">
              <h1
                className="font-orbitron text-sm tracking-[0.35em] uppercase"
                style={{ color: "rgba(232,80,58,0.60)", textShadow: "0 0 12px rgba(220,60,30,0.25)" }}
              >
                MILKY WAY
              </h1>
              <span
                className="font-noto text-[10px] tracking-wider mt-0.5"
                style={{ color: "rgba(220,100,70,0.35)" }}
              >
                银河系
              </span>
            </div>
          )}

          {/* Spherical Radar Widget at bottom center */}
          {viewMode === "galaxy" && !reverseWarping && (
            <RadarWidget
              visibleLabels={visibleLabels}
              coreScreen={coreScreen}
              coreLabel={coreLabel}
              onReturn={handleBackToStart}
            />
          )}

          {/* InfoPanel — fades in together with bloom */}
          <InfoPanel
            viewMode={viewMode}
            selectedStar={selectedStar}
            onBack={handleBackFromStar}
            visible={showPanel}
          />
        </>
      )}
    </div>
  );
}

export default App;
