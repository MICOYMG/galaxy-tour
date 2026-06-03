import { useState, useRef, useCallback, useEffect } from "react";
import type { VisibleLabel } from "../../hooks/useScreenProjection";

interface StarLabelProps {
  label: VisibleLabel;
  coreScreen: { x: number; y: number };
  onClick: (name: string) => void;
  onHoverChange: (hovered: boolean) => void;
}

/**
 * Star label with tech-style geometry line from galactic core TO the red dot.
 * Distance text only appears on hover.
 * Wandering Earth red-orange palette.
 */
export default function StarLabel({ label, coreScreen, onClick, onHoverChange }: StarLabelProps) {
  const [hovered, setHovered] = useState(false);
  const hoverCountRef = useRef(0);

  // Notify parent only when hover state actually changes (0→1 or 1→0)
  const prevParentHoverRef = useRef(false);

  const dotSize = 7;
  const lineLength = 32;

  const textOnLeft = label.screenPosition.x > window.innerWidth * 0.55;

  const accent = "#e8503a";
  const accentDim = "rgba(232,80,58,0.45)";
  const accentGlow = "rgba(232,80,58,0.60)";

  const coreX = coreScreen.x;
  const coreY = coreScreen.y;

  // Distance from core to label position
  const dx = label.screenPosition.x - coreX;
  const dy = label.screenPosition.y - coreY;

  // Distance label (kly)
  const klyDistance = Math.round(label.distance * 1.8);
  const distLabel = `${klyDistance} kly`;

  // Calculate actual red dot position:
  // The group container is at (label.screenPosition.x, label.screenPosition.y) with
  // transform: translate(-100%/-0%, -50%).
  // Inside the group, the red dot button is the last child in a flex row.
  // The dot's position within the group = group position + flex offset.
  // Since we use flex with items-center, the dot's actual screen coords depend on
  // the total width of preceding elements (text + connecting line).
  //
  // Simplification: place the red dot button at (label.screenPosition) directly,
  // and position text/lines relative to it. This way SVG line endpoint = dot position.
  const dotX = label.screenPosition.x;
  const dotY = label.screenPosition.y;

  // Use a counter so that moving between red dot and text doesn't flicker
  const handleEnter = useCallback(() => {
    hoverCountRef.current += 1;
    setHovered(true);
  }, []);

  const handleLeave = useCallback(() => {
    hoverCountRef.current -= 1;
    if (hoverCountRef.current <= 0) {
      hoverCountRef.current = 0;
      setHovered(false);
    }
  }, []);

  // Sync parent state based on whether any part of this label is hovered
  useEffect(() => {
    const isAnyHovered = hoverCountRef.current > 0;
    if (isAnyHovered !== prevParentHoverRef.current) {
      prevParentHoverRef.current = isAnyHovered;
      onHoverChange(isAnyHovered);
    }
  }, [hovered, onHoverChange]);

  // Check if this is the galactic core label or solar system (emphasized)
  const isCore = label.entry.isSpecial === "core";
  const isSolar = label.entry.isSpecial === "solar";

  // For core, use red accent
  const coreAccent = "#E8403A";
  const coreAccentDim = "rgba(232,64,58,0.55)";
  const coreAccentGlow = "rgba(232,64,58,0.70)";

  // For solar system, use warm amber accent — larger and more prominent
  const solarAccent = "#F59E0B";
  const solarAccentDim = "rgba(245,158,11,0.55)";
  const solarAccentGlow = "rgba(245,158,11,0.70)";

  // Text offset direction from dot
  const textOffsetX = textOnLeft ? -lineLength - 4 : lineLength + 4;

  // Core label: special rendering — text above the red dot, with extra clearance
  if (isCore) {
    const coreDotSize = 12;
    const coreLineLen = 52; // longer vertical line to push text higher, away from dense particles
    return (
      <div className="absolute z-[16] pointer-events-none" style={{ left: 0, top: 0, width: "100%", height: "100%" }}>
        {/* Pulsing ring around the core dot */}
        <svg className="absolute inset-0 pointer-events-none" style={{ width: "100%", height: "100%" }}>
          <circle
            cx={dotX}
            cy={dotY}
            r={hovered ? 22 : 14}
            fill="none"
            stroke={hovered ? "rgba(232,64,58,0.35)" : "rgba(232,64,58,0.12)"}
            strokeWidth={hovered ? 1.5 : 0.8}
            strokeDasharray="3 4"
            style={{ transition: "stroke 0.3s, stroke-width 0.3s, r 0.3s" }}
          />
          <circle
            cx={dotX}
            cy={dotY}
            r={hovered ? 32 : 20}
            fill="none"
            stroke={hovered ? "rgba(232,64,58,0.14)" : "rgba(232,64,58,0.05)"}
            strokeWidth={0.6}
            style={{ transition: "stroke 0.3s, r 0.3s" }}
          />
        </svg>

        {/* Vertical line: dot → upward to text */}
        <div
          className="absolute"
          style={{
            left: dotX,
            top: dotY - coreLineLen,
            width: 1,
            height: coreLineLen - coreDotSize / 2 - 4,
            background: `linear-gradient(to top, ${coreAccentDim}, rgba(232,64,58,0.06), transparent)`,
          }}
        />

        {/* Core dot button — red */}
        <button
          onClick={(e) => { e.stopPropagation(); onClick(label.entry.id); }}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className="absolute pointer-events-auto cursor-pointer"
          style={{
            left: dotX - coreDotSize / 2,
            top: dotY - coreDotSize / 2,
            width: coreDotSize,
            height: coreDotSize,
          }}
        >
          <div
            className="absolute rounded-full transition-all duration-300"
            style={{
              inset: -6,
              border: hovered ? "1.5px solid rgba(232,64,58,0.55)" : "1px solid rgba(232,64,58,0.20)",
              boxShadow: hovered ? "0 0 14px rgba(232,64,58,0.50)" : "0 0 5px rgba(232,64,58,0.12)",
            }}
          />
          <div
            className="absolute inset-0 rounded-full transition-all duration-300"
            style={
              hovered
                ? {
                    backgroundColor: coreAccent,
                    transform: "scale(1.3)",
                    boxShadow: `0 0 14px ${coreAccentGlow}, 0 0 28px rgba(232,64,58,0.35)`,
                  }
                : {
                    backgroundColor: coreAccentDim,
                    boxShadow: `0 0 6px ${coreAccentDim}`,
                  }
            }
          />
        </button>

        {/* Label text above the dot — centered, red, larger and higher */}
        <button
          onClick={(e) => { e.stopPropagation(); onClick(label.entry.id); }}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className="absolute pointer-events-auto cursor-pointer flex flex-col items-center"
          style={{
            left: dotX,
            top: dotY - coreLineLen,
            transform: "translate(-50%, -100%)",
            whiteSpace: "nowrap",
          }}
        >
          <span
            className="font-orbitron text-[15px] tracking-widest transition-all duration-300"
            style={{
              color: hovered ? "#FF4444" : "rgba(255,80,60,0.85)",
              ...(hovered ? { textShadow: "0 0 14px rgba(232,64,58,0.90), 0 0 28px rgba(232,64,58,0.40)" } : { textShadow: "0 0 6px rgba(232,64,58,0.35)" }),
            }}
          >
            {label.entry.name}
          </span>
          <span
            className="font-noto text-[12px] tracking-wider transition-colors duration-300"
            style={{ color: hovered ? "rgba(255,80,60,0.90)" : "rgba(255,80,60,0.60)" }}
          >
            {label.entry.nameCN}
          </span>
        </button>
      </div>
    );
  }

  // Solar System: emphasized label — larger dot, amber glow, text above
  if (isSolar) {
    const solarDotSize = 10;
    const solarLineLen = 36;
    return (
      <div className="absolute z-[15] pointer-events-none" style={{ left: 0, top: 0, width: "100%", height: "100%" }}>
        {/* SVG tech line from core TO solar system dot */}
        <svg
          className="absolute inset-0 pointer-events-none"
          style={{ width: "100%", height: "100%" }}
        >
          <line
            x1={coreX}
            y1={coreY}
            x2={dotX}
            y2={dotY}
            stroke={hovered ? "rgba(245,158,11,0.55)" : "rgba(245,158,11,0.16)"}
            strokeWidth={hovered ? 1.3 : 0.7}
            strokeDasharray={hovered ? "4 3" : "6 8"}
            style={{ transition: "stroke 0.3s, stroke-width 0.3s" }}
          />
          {/* Distance text on line */}
          <text
            x={coreX + dx * 0.55 + 8}
            y={coreY + dy * 0.55 - 6}
            fill={hovered ? "rgba(255,170,40,0.95)" : "rgba(245,158,11,0.50)"}
            fontSize="11"
            fontWeight="bold"
            fontFamily="Rajdhani, sans-serif"
            letterSpacing="1.5"
            opacity={hovered ? 1 : 0}
            style={{ transition: "fill 0.3s, opacity 0.3s" }}
          >
            {distLabel}
          </text>
        </svg>

        {/* Pulsing ring around solar dot */}
        <svg className="absolute inset-0 pointer-events-none" style={{ width: "100%", height: "100%" }}>
          <circle
            cx={dotX}
            cy={dotY}
            r={hovered ? 20 : 12}
            fill="none"
            stroke={hovered ? "rgba(245,158,11,0.30)" : "rgba(245,158,11,0.10)"}
            strokeWidth={hovered ? 1.5 : 0.8}
            strokeDasharray="3 4"
            style={{ transition: "stroke 0.3s, stroke-width 0.3s, r 0.3s" }}
          />
          <circle
            cx={dotX}
            cy={dotY}
            r={hovered ? 30 : 18}
            fill="none"
            stroke={hovered ? "rgba(245,158,11,0.10)" : "rgba(245,158,11,0.03)"}
            strokeWidth={0.6}
            style={{ transition: "stroke 0.3s, r 0.3s" }}
          />
        </svg>

        {/* Vertical line: dot → upward to text */}
        <div
          className="absolute"
          style={{
            left: dotX,
            top: dotY - solarLineLen,
            width: 1,
            height: solarLineLen - solarDotSize / 2 - 4,
            background: `linear-gradient(to top, ${solarAccentDim}, rgba(245,158,11,0.06), transparent)`,
          }}
        />

        {/* Solar dot button — larger, amber */}
        <button
          onClick={(e) => { e.stopPropagation(); onClick(label.entry.id); }}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className="absolute pointer-events-auto cursor-pointer"
          style={{
            left: dotX - solarDotSize / 2,
            top: dotY - solarDotSize / 2,
            width: solarDotSize,
            height: solarDotSize,
          }}
        >
          <div
            className="absolute rounded-full transition-all duration-300"
            style={{
              inset: -5,
              border: hovered ? "1.5px solid rgba(245,158,11,0.55)" : "1px solid rgba(245,158,11,0.22)",
              boxShadow: hovered ? "0 0 12px rgba(245,158,11,0.45)" : "0 0 4px rgba(245,158,11,0.12)",
            }}
          />
          <div
            className="absolute inset-0 rounded-full transition-all duration-300"
            style={
              hovered
                ? {
                    backgroundColor: solarAccent,
                    transform: "scale(1.4)",
                    boxShadow: `0 0 12px ${solarAccentGlow}, 0 0 24px rgba(245,158,11,0.30)`,
                  }
                : {
                    backgroundColor: solarAccentDim,
                    boxShadow: `0 0 6px ${solarAccentDim}`,
                  }
            }
          />
        </button>

        {/* Label text above the dot — centered */}
        <button
          onClick={(e) => { e.stopPropagation(); onClick(label.entry.id); }}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className="absolute pointer-events-auto cursor-pointer flex flex-col items-center"
          style={{
            left: dotX,
            top: dotY - solarLineLen,
            transform: "translate(-50%, -100%)",
            whiteSpace: "nowrap",
          }}
        >
          <span
            className="font-orbitron text-[13px] tracking-widest transition-all duration-300"
            style={{
              color: hovered ? "#FBBF24" : "rgba(251,191,36,0.70)",
              ...(hovered ? { textShadow: "0 0 10px rgba(245,158,11,0.80)" } : { textShadow: "0 0 4px rgba(245,158,11,0.20)" }),
            }}
          >
            {label.entry.name}
          </span>
          <span
            className="font-noto text-[10px] tracking-wider transition-colors duration-300"
            style={{ color: hovered ? "rgba(251,191,36,0.80)" : "rgba(251,191,36,0.50)" }}
          >
            {label.entry.nameCN}
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className="absolute z-[15] pointer-events-none" style={{ left: 0, top: 0, width: "100%", height: "100%" }}>
      {/* SVG tech line from core TO the red dot */}
      <svg
        className="absolute inset-0 pointer-events-none"
        style={{ width: "100%", height: "100%" }}
      >
        {/* Main line: core → dot */}
        <line
          x1={coreX}
          y1={coreY}
          x2={dotX}
          y2={dotY}
          stroke={hovered ? "rgba(232,80,58,0.55)" : "rgba(232,80,58,0.14)"}
          strokeWidth={hovered ? 1.2 : 0.6}
          strokeDasharray={hovered ? "4 3" : "6 8"}
          style={{ transition: "stroke 0.3s, stroke-width 0.3s" }}
        />
        {/* Tick marks along the line (halfway) */}
        <line
          x1={coreX + dx * 0.50 - 3}
          y1={coreY + dy * 0.50}
          x2={coreX + dx * 0.50 + 3}
          y2={coreY + dy * 0.50}
          stroke={hovered ? "rgba(232,80,58,0.40)" : "rgba(232,80,58,0.10)"}
          strokeWidth={0.8}
          style={{ transition: "stroke 0.3s" }}
        />
        {/* Distance text on the line at 55% position — only visible on hover */}
        <text
          x={coreX + dx * 0.55 + 8}
          y={coreY + dy * 0.55 - 6}
          fill={hovered ? "rgba(255,120,80,0.95)" : "rgba(232,80,58,0.50)"}
          fontSize="11"
          fontWeight="bold"
          fontFamily="Rajdhani, sans-serif"
          letterSpacing="1.5"
          opacity={hovered ? 1 : 0}
          style={{ transition: "fill 0.3s, opacity 0.3s" }}
        >
          {distLabel}
        </text>
        {/* Small circle at core origin */}
        <circle
          cx={coreX}
          cy={coreY}
          r={2.5}
          fill="none"
          stroke={hovered ? "rgba(232,80,58,0.55)" : "rgba(232,80,58,0.15)"}
          strokeWidth={0.8}
          style={{ transition: "stroke 0.3s" }}
        />
      </svg>

      {/* Red dot button — positioned exactly at label.screenPosition (the SVG line endpoint) */}
      <button
        onClick={(e) => { e.stopPropagation(); onClick(label.entry.id); }}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className="absolute pointer-events-auto cursor-pointer"
        style={{
          left: dotX - dotSize / 2,
          top: dotY - dotSize / 2,
          width: dotSize,
          height: dotSize,
        }}
      >
        {/* Outer glow ring */}
        <div
          className="absolute rounded-full transition-all duration-300"
          style={{
            inset: -3,
            border: hovered ? "1px solid rgba(232,80,58,0.55)" : "1px solid rgba(232,80,58,0.20)",
            boxShadow: hovered ? "0 0 8px rgba(232,80,58,0.40)" : "0 0 3px rgba(232,80,58,0.10)",
          }}
        />
        {/* Core dot */}
        <div
          className="absolute inset-0 rounded-full transition-all duration-300"
          style={
            hovered
              ? {
                  backgroundColor: accent,
                  transform: "scale(1.4)",
                  boxShadow: `0 0 10px ${accentGlow}, 0 0 20px rgba(232,80,58,0.25)`,
                }
              : {
                  backgroundColor: accentDim,
                  boxShadow: `0 0 4px ${accentDim}`,
                }
          }
        />
      </button>

      {/* Short connecting line segment from text to dot */}
      <div
        className="absolute h-px"
        style={{
          left: textOnLeft ? dotX - lineLength : dotX,
          top: dotY,
          width: lineLength,
          background: textOnLeft
            ? `linear-gradient(to left, ${accentDim}, rgba(232,80,58,0.08), transparent)`
            : `linear-gradient(to right, ${accentDim}, rgba(232,80,58,0.08), transparent)`,
        }}
      />

      {/* Label text — positioned next to the dot with the connecting line gap */}
      <button
        onClick={(e) => { e.stopPropagation(); onClick(label.entry.id); }}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className="absolute pointer-events-auto cursor-pointer"
        style={{
          left: dotX + textOffsetX,
          top: dotY,
          transform: `translate(${textOnLeft ? "-100%" : "0"}, -50%)`,
          whiteSpace: "nowrap",
        }}
      >
        <span
          className="font-orbitron text-[11px] tracking-wider transition-all duration-300 block"
          style={{
            color: hovered ? accent : "rgba(240,200,180,0.50)",
            ...(hovered ? { textShadow: `0 0 8px ${accentGlow}` } : {}),
          }}
        >
          {label.entry.name}
        </span>
        <span
          className="font-noto text-[9px] transition-colors duration-300 block"
          style={{ color: hovered ? "rgba(240,200,180,0.65)" : "rgba(200,150,130,0.25)" }}
        >
          {label.entry.nameCN}
        </span>
      </button>
    </div>
  );
}
