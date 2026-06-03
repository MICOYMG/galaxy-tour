import { useState, useCallback, useEffect, useRef } from "react";
import { Info, ArrowLeft, ChevronDown, ChevronUp, Globe, PanelRightClose, PanelRightOpen, Minimize2 } from "lucide-react";
import { getStarSystemData } from "../../data/planetData";
import { getScienceArticle, getStarSystemInfo } from "../../data/scienceArticles";
import PlanetInfo from "../starsystem/PlanetInfo";
import type { PlanetEntry } from "../../data/planetData";

type Lang = "zh" | "en";
type CardId = "intro" | "planets" | "blackhole";

interface InfoPanelProps {
  viewMode: "galaxy" | "starsystem";
  selectedStar: string | null;
  visible?: boolean;
  selectedPlanetId?: string | null;
  onPlanetSelect?: (planetId: string) => void;
  onPlanetDeselect?: () => void;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  sidebarCollapsed?: boolean;
  onSidebarCollapsedChange?: (collapsed: boolean) => void;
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

// ── Bilingual labels ──
const i18n = {
  backToGalaxy: { zh: "返回银河系", en: "Back to Galaxy" },
  quickFacts: { zh: "基础数据", en: "Quick Facts" },
  starSystemIntro: { zh: "恒星系介绍", en: "Star System" },
  astronomicalKnowledge: { zh: "天文知识", en: "Astronomical Knowledge" },
  planetDetail: { zh: "行星详情", en: "Planet Detail" },
  planetarySystem: { zh: "行星系统", en: "Planetary System" },
  backToList: { zh: "返回列表", en: "Back to List" },
  distance: { zh: "距离", en: "Distance" },
  diameter: { zh: "直径", en: "Diameter" },
  orbitalPeriod: { zh: "公转周期", en: "Orbital Period" },
  temperature: { zh: "温度", en: "Temperature" },
  moons: { zh: "卫星", en: "Moons" },
  rings: { zh: "光环", en: "Rings" },
  color: { zh: "颜色", en: "Color" },
  yes: { zh: "有", en: "Yes" },
  no: { zh: "无", en: "No" },
  dataSource: { zh: "数据来源: NASA / ESA / SIMBAD / JPL", en: "DATA SOURCE: NASA / ESA / SIMBAD / JPL" },
  tapToExpand: { zh: "点击展开", en: "Tap to Expand" },
  galaxyInfo: { zh: "银河信息", en: "GALAXY INFO" },
  blackHoleTitle: { zh: "人马座 A* — 超大质量黑洞", en: "Sagittarius A* — Supermassive Black Hole" },
  blackHoleSection: { zh: "黑洞结构", en: "BLACK HOLE STRUCTURE" },
  blackHoleMass: { zh: "质量", en: "Mass" },
  blackHoleEvidence: { zh: "观测证据", en: "Observational Evidence" },
  blackHoleLocation: { zh: "位置", en: "Location" },
  blackHoleLocationValue: { zh: "银河系中心", en: "Galactic Center" },
  noPlanetMessage: { zh: "尚未探测到确认的系外行星。\n该恒星系有待 JWST 等先进望远镜进一步观测。", en: "No confirmed exoplanets detected yet.\nThis star system awaits further observation by advanced telescopes like JWST." },
  earthUnit: { zh: "倍地球", en: "× Earth" },
  minimize: { zh: "最小化", en: "Minimize" },
  expand: { zh: "展开", en: "Expand" },
  cardIntro: { zh: "恒星介绍", en: "STAR INTRO" },
  cardPlanets: { zh: "行星系统", en: "PLANETS" },
  cardAsteroids: { zh: "小行星带", en: "ASTEROID BELT" },
  cardBlackHole: { zh: "黑洞结构", en: "BLACK HOLE" },
};

function t(key: keyof typeof i18n, lang: Lang): string {
  return i18n[key][lang];
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg px-3 py-2" style={{ background: "rgba(16,8,6,0.35)", border: "1px solid rgba(200,70,30,0.04)" }}>
      <p className="font-orbitron text-[8px] uppercase tracking-wider text-white/20">{label}</p>
      <p className="font-rajdhani text-xs text-white/70 mt-0.5 font-semibold">{value}</p>
    </div>
  );
}

// ── Space Image with graceful fallback ──
function SpaceImage({ src, fallbackSrc, alt }: { src: string; fallbackSrc?: string; alt: string }) {
  return (
    <div
      className="rounded-lg overflow-hidden relative"
      style={{ background: "linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 40%, #0a1a2e 60%, #0d0d1a 100%)" }}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(ellipse at 30% 50%, rgba(232,80,58,0.08) 0%, transparent 70%), radial-gradient(ellipse at 70% 30%, rgba(100,140,220,0.06) 0%, transparent 60%)",
        }}
      />
      <img
        src={src}
        alt={alt}
        className="w-full h-36 object-cover opacity-75 relative z-[1]"
        loading="lazy"
        onError={(e) => {
          const img = e.target as HTMLImageElement;
          if (img.dataset.retried !== "true" && fallbackSrc) {
            img.dataset.retried = "true";
            img.src = fallbackSrc;
          } else {
            img.style.display = "none";
          }
        }}
      />
    </div>
  );
}

// ── Card minimize button with rotation animation ──
function CardMinBtn({
  cardId, isMinimized, onClick, lang,
}: {
  cardId: CardId; isMinimized: boolean; onClick: () => void; lang: Lang;
}) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className="absolute top-3 left-3 z-10 text-white/20 hover:text-[#e8503a] transition-colors cursor-pointer p-1 rounded-full hover:bg-white/5"
      title={isMinimized ? t("expand", lang) : t("minimize", lang)}
    >
      <Minimize2
        className="w-3.5 h-3.5"
        style={{
          transform: isMinimized ? "rotate(180deg)" : "rotate(0deg)",
          transition: "transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      />
    </button>
  );
}

export default function InfoPanel({
  viewMode, selectedStar, visible = true,
  selectedPlanetId, onPlanetSelect, onPlanetDeselect,
  lang, onLangChange, sidebarCollapsed: externalCollapsed, onSidebarCollapsedChange,
}: InfoPanelProps) {
  const isPlanetSelected = !!selectedPlanetId;
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const [minimizedCards, setMinimizedCards] = useState<Record<CardId, boolean>>({});

  // Use external controlled state when provided, otherwise internal
  const collapsed = externalCollapsed !== undefined ? externalCollapsed : internalCollapsed;
  const setCollapsed = (v: boolean) => {
    if (onSidebarCollapsedChange) {
      onSidebarCollapsedChange(v);
    } else {
      setInternalCollapsed(v);
    }
  };

  const isCardMin = useCallback((id: CardId) => minimizedCards[id] === true, [minimizedCards]);

  const toggleCard = useCallback((id: CardId) => {
    setMinimizedCards(prev => {
      const next = { ...prev };
      if (next[id]) {
        delete next[id];
      } else {
        next[id] = true;
      }
      return next;
    });
  }, []);

  // Compute minimized keys
  const minimizedKeys = Object.entries(minimizedCards)
    .filter(([, v]) => v)
    .map(([k]) => k as CardId);
  const hasMinimizedCards = minimizedKeys.length > 0;

  // Track previous keys for staggered entry animation via keyframes
  const prevMinimizedKeysRef = useRef<string[]>([]);
  const enteringKeys = minimizedKeys.filter(k => !prevMinimizedKeysRef.current.includes(k));

  useEffect(() => {
    prevMinimizedKeysRef.current = [...minimizedKeys];
  });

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
            {t("galaxyInfo", lang)}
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
  const selectedPlanet: PlanetEntry | undefined = systemData?.planets.find(p => p.id === selectedPlanetId);
  // Card label helpers for sidebar tabs
  const cardLabels: Record<CardId, { zh: string; en: string }> = {
    intro: { zh: "恒星介绍", en: "STAR INTRO" },
    planets: { zh: "行星系统", en: "PLANETS" },

    blackhole: { zh: "黑洞结构", en: "BLACK HOLE" },
  };

  const starName = lang === "zh"
    ? (sysInfo?.nameCN || systemData?.starName || "")
    : (sysInfo?.name || systemData?.starName || "");

  // ── UNIFIED SIDEBAR with expand/collapse transition ──
  return (
    <div
      className="absolute right-0 top-0 bottom-0 z-30 overflow-hidden"
      style={{
        width: collapsed ? "48px" : "380px",
        background: collapsed
          ? "rgba(8,4,4,0.92)"
          : "linear-gradient(to left, rgba(8,3,3,0.96), rgba(8,3,3,0.88), transparent)",
        borderLeft: "1px solid rgba(200,70,30,0.12)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        opacity: visible ? 1 : 0,
        transition:
          "width 550ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 600ms cubic-bezier(0.22, 0.61, 0.36, 1), background 550ms ease",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      {/* ── Collapsed strip (48px) — always mounted for transition ── */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-between py-6"
        style={{
          opacity: collapsed ? 1 : 0,
          pointerEvents: collapsed ? "auto" : "none",
          transition: "opacity 400ms cubic-bezier(0.22, 0.61, 0.36, 1) 150ms",
          transitionDelay: collapsed ? "200ms" : "0ms",
        }}
      >
        {/* Expand button */}
        <button
          onClick={() => setCollapsed(false)}
          className="text-white/30 hover:text-[#e8503a] transition-colors cursor-pointer p-1"
          title={t("expand", lang)}
        >
          <PanelRightOpen className="w-4 h-4" />
        </button>

        {/* Star name — vertical */}
        <div className="flex-1 flex items-center justify-center">
          <span
            className="font-orbitron text-[11px] text-white/25 tracking-widest select-none"
            style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
          >
            {starName}
          </span>
        </div>

        {/* Color indicator dot */}
        <div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: systemData?.starColor || accentColor }}
        />

        {/* Language toggle */}
        <button
          onClick={() => onLangChange(lang === "zh" ? "en" : "zh")}
          className="text-white/25 hover:text-white/55 transition-colors cursor-pointer p-1"
          title={lang === "zh" ? "Switch to English" : "切换到中文"}
        >
          <Globe className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* ── Expanded panel (380px) — fades in when uncollapsed ── */}
      <div
        className="flex flex-col h-full"
        style={{
          width: "380px",
          opacity: collapsed ? 0 : 1,
          pointerEvents: collapsed ? "none" : "auto",
          transition: "opacity 400ms cubic-bezier(0.22, 0.61, 0.36, 1) 150ms",
          transitionDelay: collapsed ? "0ms" : "200ms",
        }}
      >
        {/* ── Header ── */}
        <div
          className="p-5 shrink-0"
          style={{ borderBottom: "1px solid rgba(200,70,30,0.08)" }}
        >
          {/* Top row: collapse button (left) + language toggle (right) */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setCollapsed(true)}
              className="text-white/30 hover:text-[#e8503a] transition-colors cursor-pointer p-0.5"
              title={t("minimize", lang)}
            >
              <PanelRightClose className="w-4 h-4" />
            </button>
            <button
              onClick={() => onLangChange(lang === "zh" ? "en" : "zh")}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-white/35 hover:text-white/75 hover:bg-white/5 transition-all cursor-pointer"
              title={lang === "zh" ? "Switch to English" : "切换到中文"}
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="font-orbitron text-[10px] tracking-wider">
                {lang === "zh" ? "EN" : "中文"}
              </span>
            </button>
          </div>

          {/* Star title */}
          <div>
            <div
              className="w-8 h-px mb-3"
              style={{ background: `linear-gradient(to right, ${accentColor}, transparent)` }}
            />
            {lang === "zh" ? (
              <h2
                className="font-noto text-xl tracking-wider leading-tight font-bold"
                style={{ color: accentColor }}
              >
                {sysInfo?.nameCN || systemData?.starName || ""}
              </h2>
            ) : (
              <h2
                className="font-orbitron text-xl tracking-wider leading-tight"
                style={{ color: accentColor }}
              >
                {sysInfo?.name || systemData?.starName || "Unknown"}
              </h2>
            )}
            <div className="flex items-center gap-2 mt-1.5">
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: systemData?.starColor || accentColor }}
              />
              <p className="font-rajdhani text-xs text-white/30 tracking-wide">
                {lang === "zh" ? (sysInfo?.typeCN || "") : (sysInfo?.type || "")}
              </p>
            </div>
          </div>
        </div>

        {/* ── Scrollable Content with Minimized Sidebar ── */}
        <div className="flex-1 flex overflow-hidden">
          {/* Main scrollable content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">

          {/* ═══════════════════════════════════════════
              STAR SYSTEM INTRO CARD (minimizable)
             ═══════════════════════════════════════════ */}
          <div className="rounded-xl overflow-hidden relative" style={glassStyle}>
            {/* Minimize button */}
            <CardMinBtn
              cardId="intro" isMinimized={isCardMin("intro")}
              onClick={() => toggleCard("intro")} lang={lang}
            />

            {/* Card header — always visible */}
            <button
              onClick={() => {
                if (isCardMin("intro")) { toggleCard("intro"); return; }
                if (isPlanetSelected && onPlanetDeselect) onPlanetDeselect();
              }}
              className="w-full flex items-center justify-between p-4 hover:bg-white/[0.02] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5 ml-6">
                <div className="w-1 h-4 rounded-full" style={{ backgroundColor: accentColorDim }} />
                <h3 className="font-orbitron text-[13px] tracking-wider uppercase" style={{ color: accentColorDim }}>
                  {t("starSystemIntro", lang)}
                </h3>
              </div>
              {isCardMin("intro") ? (
                <ChevronDown className="w-4 h-4 text-white/25" />
              ) : isPlanetSelected ? (
                <ChevronDown className="w-4 h-4 text-white/25" />
              ) : (
                <ChevronUp className="w-4 h-4 text-white/25" />
              )}
            </button>

            {/* Card body — collapses when planet selected OR card minimized */}
            <div
              className="overflow-hidden"
              style={{
                maxHeight: (isPlanetSelected || isCardMin("intro")) ? "0px" : "3000px",
                opacity: (isPlanetSelected || isCardMin("intro")) ? 0 : 1,
                transition: "max-height 600ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 500ms cubic-bezier(0.22, 0.61, 0.36, 1)",
              }}
            >
              <div className="px-4 pb-4 space-y-4">
                {/* Space Image with fallback */}
                {article && (
                  <div>
                    <SpaceImage
                      src={article.imageUrl}
                      fallbackSrc={article.fallbackUrl}
                      alt={lang === "zh" ? article.titleCN : article.title}
                    />
                    <p className="p-2 text-[9px] text-white/22 font-rajdhani italic">
                      {lang === "zh" ? article.imageCaptionCN : article.imageCaption}
                    </p>
                  </div>
                )}

                {/* Quick Facts */}
                {article && ((lang === "zh" ? article.quickFactsCN : article.quickFacts).length > 0) && (
                  <div>
                    <h4 className="font-orbitron text-[13px] tracking-wider mb-2 uppercase" style={{ color: "rgba(230,130,80,0.40)" }}>
                      {t("quickFacts", lang)}
                    </h4>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(lang === "zh" ? article.quickFactsCN : article.quickFacts).map((fact, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg px-3 py-2"
                          style={{ background: "rgba(16,8,6,0.35)", border: "1px solid rgba(200,70,30,0.04)" }}
                        >
                          <p className="font-orbitron text-[12px] uppercase tracking-wider" style={{ color: accentColorDim }}>
                            {fact.label}
                          </p>
                          <p className="font-rajdhani text-[11px] text-white/80 mt-0.5 font-semibold">
                            {fact.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Description */}
                {sysInfo?.description && (
                  <div className="rounded-lg p-3" style={{ background: "rgba(8,4,4,0.35)" }}>
                    <p className={`text-[13px] text-white/42 leading-relaxed ${lang === "zh" ? "font-noto" : "font-rajdhani"}`}>
                      {lang === "zh" ? (sysInfo.descriptionCN || sysInfo.description) : sysInfo.description}
                    </p>
                  </div>
                )}

                {/* Science Article */}
                {article?.content && (
                  <div className="rounded-lg p-3" style={{ background: "rgba(8,4,4,0.35)" }}>
                    <h4 className="font-orbitron text-[13px] tracking-wider mb-2.5 uppercase" style={{ color: "rgba(230,130,80,0.55)" }}>
                      {t("astronomicalKnowledge", lang)}
                    </h4>
                    <p className={`text-[12px] text-white/30 leading-relaxed whitespace-pre-line text-justify ${lang === "zh" ? "font-noto" : "font-rajdhani"}`}>
                      {lang === "zh" ? (article.contentCN || article.content) : article.content}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ═══════════════════════════════════════════
              PLANET SYSTEM LIST & DETAIL CARD (minimizable)
             ═══════════════════════════════════════════ */}
          {systemData && systemData.planets.length > 0 && (
            <div className="rounded-xl overflow-hidden relative" style={glassStyle}>
              {/* Minimize button */}
              <CardMinBtn
                cardId="planets" isMinimized={isCardMin("planets")}
                onClick={() => toggleCard("planets")} lang={lang}
              />

              {/* Section header */}
              <div className="flex items-center gap-2 p-4 pb-2">
                <span
                  className="w-1.5 h-1.5 rounded-full ml-6"
                  style={{ backgroundColor: isPlanetSelected ? (selectedPlanet?.color || accentColor) : accentColor }}
                />
                <h3 className="font-orbitron text-[13px] tracking-wider uppercase" style={{ color: accentColorDim }}>
                  {isPlanetSelected ? t("planetDetail", lang) : t("planetarySystem", lang)}
                </h3>
                {isPlanetSelected && onPlanetDeselect && (
                  <button
                    onClick={onPlanetDeselect}
                    className="ml-auto flex items-center gap-0.5 font-rajdhani text-[10px] text-white/25 hover:text-white/55 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    {t("backToList", lang)}
                  </button>
                )}
              </div>

              {/* Card body — collapses when card minimized */}
              <div
                className="overflow-hidden"
                style={{
                  maxHeight: isCardMin("planets") ? "0px" : "3000px",
                  opacity: isCardMin("planets") ? 0 : 1,
                  transition: "max-height 600ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 500ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                }}
              >
                {/* Planet list — visible when NO planet selected */}
                <div
                  className="overflow-hidden"
                  style={{
                    maxHeight: isPlanetSelected ? "0px" : "3000px",
                    opacity: isPlanetSelected ? 0 : 1,
                    transition: "max-height 600ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 500ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                  }}
                >
                  <div className="px-4 pb-4 space-y-1.5">
                    {systemData.planets.map((planet) => (
                      <div
                        key={planet.id}
                        onClick={() => onPlanetSelect?.(planet.id)}
                        className={`transition-all duration-300 rounded-xl ${
                          onPlanetSelect ? "cursor-pointer" : ""
                        }`}
                      >
                        <PlanetInfo planet={planet} lang={lang} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Planet detail — visible when planet selected */}
                <div
                  className="overflow-hidden"
                  style={{
                    maxHeight: isPlanetSelected ? "600px" : "0px",
                    opacity: isPlanetSelected ? 1 : 0,
                    transition: "max-height 550ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 450ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                  }}
                >
                  {selectedPlanet && (
                    <div className="px-4 pb-4">
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className="relative w-14 h-14 rounded-full shrink-0 flex items-center justify-center"
                          style={{
                            backgroundColor: selectedPlanet.color + "25",
                            boxShadow: `0 0 30px ${selectedPlanet.color}40, 0 0 60px ${selectedPlanet.color}15`,
                          }}
                        >
                          <div className="w-7 h-7 rounded-full" style={{ backgroundColor: selectedPlanet.color }} />
                          {selectedPlanet.hasRings && (
                            <div
                              className="absolute w-10 h-2 rounded-full -rotate-[30deg] opacity-30"
                              style={{ background: `linear-gradient(90deg, transparent, ${selectedPlanet.color}, transparent)` }}
                            />
                          )}
                        </div>
                        <div>
                          <h4 className={lang === "zh" ? "font-noto text-sm text-white/85 font-bold" : "font-orbitron text-sm text-white/85"}>
                            {lang === "zh" ? selectedPlanet.nameCN : selectedPlanet.name}
                          </h4>
                          <span className="font-rajdhani text-[10px] text-white/25 uppercase">
                            {lang === "zh" ? selectedPlanet.type : selectedPlanet.typeEN}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
                        <DetailItem label={t("distance", lang)} value={`${selectedPlanet.distanceAU} AU`} />
                        <DetailItem label={t("diameter", lang)} value={lang === "zh" ? `${selectedPlanet.size.toFixed(1)} 倍地球` : `${selectedPlanet.size.toFixed(1)}× Earth`} />
                        <DetailItem label={t("orbitalPeriod", lang)} value={lang === "zh" ? selectedPlanet.period : selectedPlanet.periodEN} />
                        <DetailItem label={t("temperature", lang)} value={lang === "zh" ? selectedPlanet.temperature : selectedPlanet.temperatureEN} />
                        {selectedPlanet.moons > 0 && <DetailItem label={t("moons", lang)} value={`${selectedPlanet.moons}`} />}
                        {selectedPlanet.hasRings && <DetailItem label={t("rings", lang)} value={t("yes", lang)} />}
                      </div>
                      <div className="mt-4 pt-3" style={{ borderTop: "1px solid rgba(200,70,30,0.06)" }}>
                        <div className="flex items-center gap-2">
                          <span className="font-rajdhani text-[9px] text-white/20">{t("color", lang)}</span>
                          <div className="flex-1 h-1 rounded-full" style={{ background: `linear-gradient(to right, ${selectedPlanet.color}88, ${selectedPlanet.color}22)` }} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════
              BLACK HOLE STRUCTURE CARD (minimizable)
             ═══════════════════════════════════════════ */}
          {selectedStar === "galactic-core" && (
            <div className="rounded-xl overflow-hidden relative" style={glassStyle}>
              {/* Minimize button */}
              <CardMinBtn
                cardId="blackhole" isMinimized={isCardMin("blackhole")}
                onClick={() => toggleCard("blackhole")} lang={lang}
              />

              <div className="flex items-center gap-2 p-4 pb-2">
                <span className="w-1 h-4 rounded-full ml-6" style={{ backgroundColor: accentColorDim }} />
                <h3 className="font-orbitron text-[13px] tracking-wider uppercase" style={{ color: accentColorDim }}>
                  {t("blackHoleSection", lang)}
                </h3>
              </div>

              {/* Card body — collapses when card minimized */}
              <div
                className="overflow-hidden"
                style={{
                  maxHeight: isCardMin("blackhole") ? "0px" : "600px",
                  opacity: isCardMin("blackhole") ? 0 : 1,
                  transition: "max-height 600ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 500ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                }}
              >
                <div className="px-4 pb-4 space-y-3">
                  <div className="rounded-lg p-3 space-y-2.5" style={{ background: "rgba(8,4,4,0.35)" }}>
                    <h4 className="font-orbitron text-[13px] tracking-wider uppercase" style={{ color: accentColorDim }}>
                      {t("blackHoleTitle", lang)}
                    </h4>
                    <p className="text-[13px] leading-relaxed" style={{ color: "rgba(255,220,200,0.55)" }}>
                      银核最核心、最具标志性的存在，是一个名为<span className="font-semibold" style={{ color: "rgba(255,180,120,0.75)" }}>「人马座A*」</span>（Sagittarius A*）的超大质量黑洞。
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 pt-1">
                      <DetailItem label={t("blackHoleMass", lang)} value={lang === "zh" ? "≈ 430万 M☉" : "≈ 4.3M Solar Masses"} />
                      <DetailItem label={t("blackHoleLocation", lang)} value={t("blackHoleLocationValue", lang)} />
                    </div>
                    <div className="rounded-md p-2.5 mt-1" style={{ background: "rgba(16,8,6,0.45)", borderLeft: "2px solid rgba(232,80,58,0.25)" }}>
                      <p className="font-orbitron text-[12px] tracking-wider mb-1 uppercase" style={{ color: "rgba(230,130,80,0.50)" }}>
                        {t("blackHoleEvidence", lang)}
                      </p>
                      <p className="text-[12px] leading-relaxed" style={{ color: "rgba(255,255,255,0.30)" }}>
                        {lang === "zh"
                          ? "凭借其强大的引力，它控制着整个银河系的运转。天文学家通过观测发现，银核附近的一些恒星正以超乎想象的速度围绕一个看不见的点高速旋转，这为超大质量黑洞的存在提供了决定性证据。"
                          : "With immense gravitational power, it governs the entire Milky Way's rotation. Astronomers have observed stars near the core orbiting an invisible point at extraordinary speeds — decisive evidence of a supermassive black hole."
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* No planets message */}
          {systemData && systemData.planets.length === 0 && (
            <div className="rounded-xl p-5 text-center" style={glassStyle}>
              <p className={`text-xs text-white/25 leading-relaxed whitespace-pre-line ${lang === "zh" ? "font-noto" : "font-rajdhani"}`}>
                {t("noPlanetMessage", lang)}
              </p>
            </div>
          )}
          </div>

          {/* ── @keyframes for sidebar tag slide-in ── */}
          <style>{`
            @keyframes sidebar-slide-in {
              from { opacity: 0; transform: translateX(16px); }
              to   { opacity: 1; transform: translateX(0px); }
            }
          `}</style>

          {/* ── Minimized Cards Sidebar (right edge) — always in DOM, animated via CSS ── */}
          <div
            className="shrink-0 flex flex-col items-center gap-2 overflow-hidden"
            style={{
              width: hasMinimizedCards ? "38px" : "0px",
              opacity: hasMinimizedCards ? 1 : 0,
              paddingTop: hasMinimizedCards ? "12px" : "0px",
              paddingBottom: hasMinimizedCards ? "12px" : "0px",
              paddingLeft: hasMinimizedCards ? "4px" : "0px",
              paddingRight: hasMinimizedCards ? "4px" : "0px",
              background: hasMinimizedCards ? "rgba(8,4,4,0.78)" : "transparent",
              borderLeft: hasMinimizedCards ? "1px solid rgba(200,70,30,0.10)" : "1px solid transparent",
              pointerEvents: hasMinimizedCards ? "auto" : "none",
              transition: "width 380ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 320ms cubic-bezier(0.22, 0.61, 0.36, 1), padding 380ms cubic-bezier(0.22, 0.61, 0.36, 1), border-color 380ms ease, background 380ms ease",
            }}
          >
            {minimizedKeys.map((cardId, idx) => {
              const isEntering = enteringKeys.includes(cardId);
              return (
                <button
                  key={cardId}
                  onClick={() => toggleCard(cardId)}
                  className="flex-1 flex items-center justify-center w-full rounded-md hover:bg-white/5 cursor-pointer group py-2 overflow-hidden"
                  title={`${t("expand", lang)}: ${cardLabels[cardId]?.[lang] || cardId}`}
                  style={{
                    writingMode: "vertical-rl",
                    textOrientation: "mixed",
                    ...(isEntering
                      ? {
                          animation: `sidebar-slide-in 450ms cubic-bezier(0.34, 1.56, 0.64, 1) ${idx * 80}ms both`,
                        }
                      : {}),
                  }}
                >
                  <span className="font-orbitron text-[9px] text-white/25 group-hover:text-[#e8503a] transition-colors tracking-widest leading-relaxed whitespace-nowrap">
                    {cardLabels[cardId]?.[lang] || cardId}
                  </span>
                </button>
              );
            })}
            {/* Decorative dot at bottom */}
            <div
              className="w-1 h-1 rounded-full bg-white/10 shrink-0"
              style={{
                opacity: hasMinimizedCards ? 1 : 0,
                transform: hasMinimizedCards ? "scale(1)" : "scale(0)",
                transition: "opacity 320ms cubic-bezier(0.22, 0.61, 0.36, 1) 120ms, transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1) 120ms",
              }}
            />
          </div>
        </div>

        {/* ── Footer ── */}
        <div
          className="p-3 shrink-0"
          style={{ borderTop: "1px solid rgba(200,70,30,0.05)" }}
        >
          <p className="font-orbitron text-[8px] text-white/10 text-center tracking-widest">
            {t("dataSource", lang)}
          </p>
        </div>
      </div>
    </div>
  );
}
