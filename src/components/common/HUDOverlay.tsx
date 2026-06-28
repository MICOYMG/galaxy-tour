interface HUDOverlayProps {
  viewMode: "galaxy" | "starsystem";
  selectedStar: string | null;
}

export default function HUDOverlay({ viewMode, selectedStar }: HUDOverlayProps) {
  return (
    <div className="absolute top-0 left-0 right-0 z-20 pointer-events-none">
      <div className="flex items-center justify-between px-6 py-4">
        <div
          className="rounded-lg px-5 py-3 flex items-center gap-3 pointer-events-auto"
          style={{
            background: "rgba(8,4,4,0.82)",
            border: "1px solid rgba(200,70,30,0.18)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div className="relative flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${
                viewMode === "galaxy"
                  ? "bg-[#e8503a] shadow-[0_0_10px_rgba(232,80,58,0.55)]"
                  : "bg-[#f0c0a0] shadow-[0_0_8px_rgba(240,180,140,0.4)]"
              }`}
            />
            <h1 className="font-orbitron text-sm font-bold text-[#f0e0d8]/90 tracking-widest">
              遨游银河系 — 网页版
            </h1>
          </div>
          <span className="text-[#d0a090]/25 font-thin">|</span>
          <span className="font-rajdhani text-xs text-[#c8a898]/50 uppercase tracking-wider">
            {viewMode === "galaxy" ? "GALAXY VIEW" : selectedStar || "STAR SYSTEM"}
          </span>
        </div>

        <div
          className="rounded-lg px-4 py-2 pointer-events-auto"
          style={{
            background: "rgba(8,4,4,0.75)",
            border: "1px solid rgba(200,70,30,0.10)",
            backdropFilter: "blur(8px)",
          }}
        >
          <span className="font-orbitron text-xs tracking-wider" style={{ color: "rgba(232,100,60,0.55)" }}>
            GALACTIC VIEW
          </span>
        </div>
      </div>
    </div>
  );
}
