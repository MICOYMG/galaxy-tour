import type { PlanetEntry } from "../../data/planetData";

type Lang = "zh" | "en";

interface PlanetInfoProps {
  planet: PlanetEntry;
  lang?: Lang;
}

const labels = {
  distance: { zh: "距离", en: "Distance" },
  diameter: { zh: "直径", en: "Diameter" },
  orbitalPeriod: { zh: "公转周期", en: "Orbital Period" },
  temperature: { zh: "温度", en: "Temperature" },
  moons: { zh: "颗卫星", en: "moons" },
};

export default function PlanetInfo({ planet, lang = "zh" }: PlanetInfoProps) {
  const displayName = lang === "zh" ? planet.nameCN : planet.name;
  const isEn = lang === "en";

  return (
    <div className="glass-panel rounded-xl p-3 hover:bg-white/5 transition-all cursor-pointer group">
      <div className="flex items-start gap-3">
        {/* Planet icon */}
        <div
          className="w-8 h-8 rounded-full shrink-0 mt-0.5 flex items-center justify-center"
          style={{
            backgroundColor: planet.color + "30",
            boxShadow: `0 0 12px ${planet.color}40`,
          }}
        >
          <div
            className="w-4 h-4 rounded-full"
            style={{ backgroundColor: planet.color }}
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h4 className={`text-xs text-white/80 group-hover:text-white transition-colors ${isEn ? "font-orbitron" : "font-noto font-medium"}`}>
              {displayName}
            </h4>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
            <div className="flex items-center justify-between">
              <span className="font-rajdhani text-[10px] text-white/25">{labels.distance[lang]}</span>
              <span className="font-orbitron text-[10px] text-space-accent/60">
                {planet.distanceAU} AU
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-rajdhani text-[10px] text-white/25">{labels.diameter[lang]}</span>
              <span className="font-orbitron text-[10px] text-space-accent/60">
                {planet.size.toFixed(1)}×
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-rajdhani text-[10px] text-white/25">{labels.orbitalPeriod[lang]}</span>
              <span className="font-orbitron text-[10px] text-space-amber/60">
                {lang === "zh" ? planet.period : planet.periodEN}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-rajdhani text-[10px] text-white/25">{labels.temperature[lang]}</span>
              <span className="font-orbitron text-[10px] text-white/40">
                {lang === "zh" ? planet.temperature : planet.temperatureEN}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-2">
            <span className="font-rajdhani text-[10px] text-white/20 uppercase">
              {lang === "zh" ? planet.type : planet.typeEN}
            </span>
            {planet.moons > 0 && (
              <span className="font-orbitron text-[10px] text-white/20">
                {planet.moons} {labels.moons[lang]}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
