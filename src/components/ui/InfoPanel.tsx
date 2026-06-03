import { Info, ArrowLeft } from "lucide-react";
import { getStarSystemData } from "../../data/planetData";
import { getScienceArticle, getStarSystemInfo } from "../../data/scienceArticles";
import PlanetInfo from "../starsystem/PlanetInfo";

interface InfoPanelProps {
  viewMode: "galaxy" | "starsystem";
  selectedStar: string | null;
  onBack: () => void;
  visible?: boolean;
}

const panelStyle = {
  background: "rgba(8,4,4,0.92)",
  borderLeft: "1px solid rgba(200,70,30,0.12)",
  backdropFilter: "blur(20px)",
};

const glassStyle = {
  background: "rgba(16,8,6,0.55)",
  border: "1px solid rgba(200,70,30,0.06)",
};

const accentColor = "#e8503a";
const accentColorDim = "rgba(232,80,58,0.55)";

export default function InfoPanel({ viewMode, selectedStar, onBack, visible = true }: InfoPanelProps) {
  // Galaxy view - collapsed info trigger
  if (viewMode === "galaxy") {
    return (
      <div className="absolute right-0 top-0 bottom-0 z-20 flex items-center">
        <div
          className="rounded-l-xl px-2 py-8 flex flex-col items-center gap-3 hover:bg-white/5 transition-all group cursor-pointer"
          style={panelStyle}
        >
          <Info
            className="w-4 h-4 text-[#d0a090]/30 group-hover:text-[#e8503a] transition-colors"
          />
          <span
            className="font-orbitron text-[10px] text-white/18 group-hover:text-white/45 transition-colors tracking-widest"
            style={{ writingMode: "vertical-rl" }}
          >
            GALAXY INFO
          </span>
        </div>
      </div>
    );
  }

  // Star system detail view
  if (!selectedStar) return null;

  const systemData = getStarSystemData(selectedStar);
  const article = getScienceArticle(selectedStar);
  const sysInfo = getStarSystemInfo(selectedStar);

  return (
    <div
      className="absolute right-0 top-0 bottom-0 z-30 flex flex-col transition-all duration-700 ease-out"
      style={{
        width: "380px",
        background: "linear-gradient(to left, rgba(8,3,3,0.96), rgba(8,3,3,0.88), transparent)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : "translateX(40px)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      {/* Header */}
      <div
        className="p-5 shrink-0"
        style={{ borderBottom: "1px solid rgba(200,70,30,0.08)" }}
      >
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white/35 hover:text-white/85 transition-colors cursor-pointer group mb-4"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span className="font-rajdhani text-sm font-medium">返回银河系</span>
        </button>

        {/* Star title */}
        <div>
          {/* Decorative line */}
          <div
            className="w-8 h-px mb-3"
            style={{ background: `linear-gradient(to right, ${accentColor}, transparent)` }}
          />
          <h2
            className="font-orbitron text-xl tracking-wider leading-tight"
            style={{ color: accentColor }}
          >
            {sysInfo?.name || systemData?.starName || "Unknown"}
          </h2>
          <p className="font-noto text-sm text-white/75 mt-1 font-medium">
            {sysInfo?.nameCN || ""}
          </p>
          <div className="flex items-center gap-2 mt-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: systemData?.starColor || accentColor }}
            />
            <p className="font-rajdhani text-xs text-white/30 tracking-wide">
              {sysInfo?.type || ""}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {/* Space Image */}
        {article && (
          <div className="rounded-xl overflow-hidden" style={glassStyle}>
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-40 object-cover opacity-80"
              loading="lazy"
            />
            <p className="p-2 text-[9px] text-white/22 font-rajdhani italic">
              {article.imageCaption}
            </p>
          </div>
        )}

        {/* Quick Facts Grid */}
        {article && article.quickFacts.length > 0 && (
          <div>
            <h3
              className="font-orbitron text-[10px] tracking-widest mb-2.5 uppercase"
              style={{ color: "rgba(230,130,80,0.50)" }}
            >
              Quick Facts
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
              {article.quickFacts.map((fact, idx) => (
                <div
                  key={idx}
                  className="rounded-lg px-3 py-2"
                  style={glassStyle}
                >
                  <p
                    className="font-orbitron text-[9px] uppercase tracking-wider"
                    style={{ color: accentColorDim }}
                  >
                    {fact.label}
                  </p>
                  <p className="font-rajdhani text-xs text-white/80 mt-0.5 font-semibold">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Description */}
        {sysInfo?.description && (
          <div className="rounded-xl p-4" style={glassStyle}>
            <p className="font-rajdhani text-[11px] text-white/45 leading-relaxed">
              {sysInfo.description}
            </p>
          </div>
        )}

        {/* Science Article */}
        {article?.content && (
          <div className="rounded-xl p-4" style={glassStyle}>
            <h3
              className="font-orbitron text-[10px] tracking-wider mb-3 uppercase"
              style={{ color: "rgba(230,130,80,0.65)" }}
            >
              Astronomical Knowledge
            </h3>
            <p className="font-noto text-[11px] text-white/35 leading-relaxed whitespace-pre-line text-justify">
              {article.content}
            </p>
          </div>
        )}

        {/* Planet Data List */}
        {systemData && systemData.planets.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
              <h3
                className="font-orbitron text-[10px] tracking-wider uppercase"
                style={{ color: accentColorDim }}
              >
                Planetary System
              </h3>
            </div>
            <div className="space-y-1.5">
              {systemData.planets.map((planet) => (
                <PlanetInfo key={planet.id} planet={planet} />
              ))}
            </div>
          </div>
        )}

        {/* No planets message */}
        {systemData && systemData.planets.length === 0 && (
          <div className="rounded-xl p-5 text-center" style={glassStyle}>
            <p className="font-rajdhani text-xs text-white/25 leading-relaxed">
              No confirmed exoplanets detected yet.
              This star system awaits further observation by advanced telescopes like JWST.
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        className="p-3 shrink-0"
        style={{ borderTop: "1px solid rgba(200,70,30,0.05)" }}
      >
        <p className="font-orbitron text-[8px] text-white/10 text-center tracking-widest">
          DATA SOURCE: NASA / ESA / SIMBAD / JPL
        </p>
      </div>
    </div>
  );
}
