import { useState, useRef, useCallback, useEffect } from "react";
import type { CameraSetup } from "./engine/CameraController";
import { useScreenProjection, VisibleLabel } from "./hooks/useScreenProjection";
import StarLabel from "./components/galaxy/StarLabel";
import GalaxyCanvas from "./components/galaxy/GalaxyCanvas";
import LoadingScreen from "./components/ui/LoadingScreen";
import InfoPanel from "./components/ui/InfoPanel";
import StarSystemView from "./components/starsystem/StarSystemView";
import BlackHoleView from "./components/galaxy/BlackHoleView";
import RadarWidget from "./components/galaxy/RadarWidget";

type TransitionPhase = "idle" | "expanding" | "complete";
type Lang = "zh" | "en";

function App() {
  const [loading, setLoading] = useState(true);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>("idle");
  const [viewMode, setViewMode] = useState<"galaxy" | "starsystem">("galaxy");
  const [selectedStar, setSelectedStar] = useState<string | null>(null);
  const [galaxyRotation, setGalaxyRotation] = useState(0);
  const [isLabelHovered, setIsLabelHovered] = useState(false);
  const [hoveredLabelName, setHoveredLabelName] = useState("");
  const [hoveredLabelNameCN, setHoveredLabelNameCN] = useState("");
  const [starTransitioning, setStarTransitioning] = useState(false);
  const [starSystemVisible, setStarSystemVisible] = useState(true);
  const [reverseWarping, setReverseWarping] = useState(false);
  const [galaxyUIOpacity, setGalaxyUIOpacity] = useState(0);
  const [selectedPlanetId, setSelectedPlanetId] = useState<string | null>(null);
  const [lang, setLang] = useState<Lang>("zh");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Zoom animation states
  const [zoomToStarId, setZoomToStarId] = useState<string | null>(null);
  const [isZooming, setIsZooming] = useState(false);
  const [showBlur, setShowBlur] = useState(false);
  const [showPanel, setShowPanel] = useState(false);

  const cameraRef = useRef<CameraSetup | null>(null);
  const uiFadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Fade in galaxy UI when loading finishes
  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => setGalaxyUIOpacity(1), 100);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  // When user clicks the red dot on loading screen
  const handleEnterClick = useCallback(() => {
    setTransitionPhase("expanding");
  }, []);

  // Return to the initial idle screen (red dot) — with reverse warp animation
  const handleBackToStart = useCallback(() => {
    setShowBlur(false);
    setShowPanel(false);
    setIsLabelHovered(false);
    setSelectedPlanetId(null);
    // Fade out galaxy UI first, then trigger reverse warp
    setGalaxyUIOpacity(0);
    if (uiFadeTimerRef.current) clearTimeout(uiFadeTimerRef.current);
    uiFadeTimerRef.current = setTimeout(() => {
      setReverseWarping(true);
    }, 650);
  }, []);

  // Reverse warp finished → switch to idle state
  const handleReverseComplete = useCallback(() => {
    if (uiFadeTimerRef.current) clearTimeout(uiFadeTimerRef.current);
    setGalaxyUIOpacity(0);
    setReverseWarping(false);
    setTransitionPhase("idle");
    setLoading(true);
    setViewMode("galaxy");
    setSelectedStar(null);
    setSelectedPlanetId(null);
    setZoomToStarId(null);
    setIsZooming(false);
  }, []);

  // Return to galaxy view from star system
  const handleBackFromStar = useCallback(() => {
    // Hide blur and panel immediately
    setShowBlur(false);
    setShowPanel(false);
    setIsLabelHovered(false);
    setHoveredLabelName("");
    setHoveredLabelNameCN("");
    setSelectedPlanetId(null);
    setStarTransitioning(true);

    // Start BOTH reverse animations simultaneously:
    // 1. GalaxyCanvas: reverse scatter + fade in
    // 2. StarSystemView: disassemble + fade out
    setZoomToStarId(null);
    setStarSystemVisible(false);
    // ✦ 提前恢复转速：不再等 1450ms，立即让 galaxy 恢复正常自转速度
    setIsZooming(false);

    // Wait for exit animation (1.35s) + small buffer
    // then switch viewMode to unmount cleanly
    setTimeout(() => {
      setViewMode("galaxy");
      setSelectedStar(null);
      setStarTransitioning(false);
      setStarSystemVisible(true); // reset for next entry
    }, 1450);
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

  // Planet click — toggle selection (click same planet to deselect), expand sidebar
  const handlePlanetClick = useCallback((planetId: string) => {
    setSelectedPlanetId(prev => prev === planetId ? null : planetId);
    setSidebarCollapsed(false);
  }, []);

  const handlePlanetDeselect = useCallback(() => {
    setSelectedPlanetId(null);
  }, []);

  // Click central star in starsystem view → show star intro, expand sidebar
  const handleStarCenterClick = useCallback(() => {
    setSelectedPlanetId(null);
    setSidebarCollapsed(false);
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

  const handleLabelHover = useCallback((hovered: boolean, name?: string, nameCN?: string) => {
    setIsLabelHovered(hovered);
    if (hovered && name) {
      setHoveredLabelName(name);
      setHoveredLabelNameCN(nameCN || "");
    } else if (!hovered) {
      setHoveredLabelName("");
      setHoveredLabelNameCN("");
    }
  }, []);

  const handleStarClick = useCallback(
    (starId: string) => {
      if (viewMode === "starsystem" || isZooming) return;
      setIsLabelHovered(false); // Clear lingering hover state
      setHoveredLabelName("");
      setHoveredLabelNameCN("");
      setStarTransitioning(true);
      setSelectedStar(starId);
      setIsZooming(true);
      setSidebarCollapsed(false); // Expand sidebar when entering star system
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

      {/* Subtle transition veil — only during zoom, removed once star system is settled */}
      {isZooming && (
        <div
          className="absolute inset-0 z-[5] pointer-events-none transition-opacity duration-1000"
          style={{
            backdropFilter: "blur(4px) brightness(0.75)",
            WebkitBackdropFilter: "blur(4px) brightness(0.75)",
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
          {/* Galaxy UI wrapper with fade-in/out transition */}
          <div
            style={{
              opacity: galaxyUIOpacity,
              transition: "opacity 650ms ease-in-out",
              pointerEvents: galaxyUIOpacity > 0.05 ? "auto" : "none",
            }}
          >
            {/* Star labels (only galaxy mode, not during transition or reverse warp) */}
            {viewMode === "galaxy" && !isZooming && !starTransitioning && !reverseWarping &&
              <>
                {coreLabel && (
                  <StarLabel
                    key="galactic-core"
                    label={coreLabel}
                    coreScreen={coreScreen}
                    onClick={handleStarClick}
                    onHoverChange={handleLabelHover}
                  />
                )}
                {visibleLabels.map((label: VisibleLabel) => (
                  <StarLabel
                    key={label.entry.id}
                    label={label}
                    coreScreen={coreScreen}
                    onClick={handleStarClick}
                    onHoverChange={handleLabelHover}
                  />
                ))}
              </>}

            {/* Galaxy name at top-center — hidden during reverse warp */}
            {viewMode === "galaxy" && !reverseWarping && (
              <div className="absolute top-0 left-0 right-0 z-20 pointer-events-none flex flex-col items-center pt-5">
                {lang === "zh" ? (
                  <>
                    <h1
                      className="font-noto text-sm tracking-[0.25em] font-bold"
                      style={{ color: "rgba(232,80,58,0.60)", textShadow: "0 0 12px rgba(220,60,30,0.25)" }}
                    >
                      银河系
                    </h1>
                  </>
                ) : (
                  <>
                    <h1
                      className="font-orbitron text-sm tracking-[0.35em] uppercase"
                      style={{ color: "rgba(232,80,58,0.60)", textShadow: "0 0 12px rgba(220,60,30,0.25)" }}
                    >
                      MILKY WAY
                    </h1>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Radar Widget — always visible, behavior adapts to viewMode */}
          {!reverseWarping && (
            <RadarWidget
              visibleLabels={viewMode === "galaxy" ? visibleLabels : []}
              coreScreen={coreScreen}
              coreLabel={viewMode === "galaxy" ? coreLabel : null}
              onReturn={viewMode === "galaxy" ? handleBackToStart : handleBackFromStar}
              externalHoveredName={hoveredLabelName}
              externalHoveredNameCN={hoveredLabelNameCN}
            />
          )}

          {/* Star System View — independent particle system (starsystem mode) */}
          {viewMode === "starsystem" && selectedStar && selectedStar !== "galactic-core" && (
            <StarSystemView
              starId={selectedStar}
              visible={starSystemVisible}
              lang={lang}
              onPlanetClick={handlePlanetClick}
              onStarClick={handleStarCenterClick}
            />
          )}

          {/* Black Hole View — full-screen Sagittarius A* visualization */}
          {viewMode === "starsystem" && selectedStar === "galactic-core" && (
            <BlackHoleView visible={starSystemVisible} />
          )}

          {/* InfoPanel — fades in together with bloom */}
          <InfoPanel
            viewMode={viewMode}
            selectedStar={selectedStar}
            visible={showPanel}
            selectedPlanetId={selectedPlanetId}
            onPlanetSelect={handlePlanetClick}
            onPlanetDeselect={handlePlanetDeselect}
            lang={lang}
            onLangChange={setLang}
            sidebarCollapsed={sidebarCollapsed}
            onSidebarCollapsedChange={setSidebarCollapsed}
          />
        </>
      )}
    </div>
  );
}

export default App;
