import type { PlanetEntry } from "../../data/planetData";

interface PlanetInfoProps {
  planet: PlanetEntry;
}

export default function PlanetInfo({ planet }: PlanetInfoProps) {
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
            <h4 className="font-orbitron text-xs text-white/80 group-hover:text-white transition-colors">
              {planet.name}
            </h4>
            <span className="font-noto text-[10px] text-white/40 ml-2">
              {planet.nameCN}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
            <div className="flex items-center justify-between">
              <span className="font-rajdhani text-[10px] text-white/25">距离</span>
              <span className="font-orbitron text-[10px] text-space-accent/60">
                {planet.distanceAU} AU
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-rajdhani text-[10px] text-white/25">直径</span>
              <span className="font-orbitron text-[10px] text-space-accent/60">
                {planet.size.toFixed(1)}x
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-rajdhani text-[10px] text-white/25">公转周期</span>
              <span className="font-orbitron text-[10px] text-space-amber/60">
                {planet.period}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-rajdhani text-[10px] text-white/25">温度</span>
              <span className="font-orbitron text-[10px] text-white/40">
                {planet.temperature}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-2">
            <span className="font-rajdhani text-[10px] text-white/20 uppercase">
              {planet.type}
            </span>
            {planet.moons > 0 && (
              <span className="font-orbitron text-[10px] text-white/20">
                {planet.moons} moons
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
