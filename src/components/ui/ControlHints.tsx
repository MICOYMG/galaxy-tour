import { MousePointer2, ZoomIn, Star } from "lucide-react";

interface ControlHintsProps {
  viewMode: "galaxy" | "starsystem";
}

export default function ControlHints({ viewMode }: ControlHintsProps) {
  if (viewMode === "starsystem") return null;

  return (
    <div className="absolute bottom-6 left-6 z-20">
      <div
        className="rounded-xl px-5 py-3 flex items-center gap-6"
        style={{
          background: "rgba(8,4,4,0.78)",
          border: "1px solid rgba(200,70,30,0.12)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div className="flex items-center gap-2">
          <MousePointer2 className="w-4 h-4" style={{ color: "rgba(232,100,60,0.45)" }} />
          <span className="font-rajdhani text-xs text-[#c8a898]/50">拖拽旋转</span>
        </div>
        <div className="w-px h-4 bg-[#e05030]/15" />
        <div className="flex items-center gap-2">
          <ZoomIn className="w-4 h-4" style={{ color: "rgba(232,100,60,0.45)" }} />
          <span className="font-rajdhani text-xs text-[#c8a898]/50">固定景别</span>
        </div>
        <div className="w-px h-4 bg-[#e05030]/15" />
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4" style={{ color: "rgba(232,100,60,0.45)" }} />
          <span className="font-rajdhani text-xs text-[#c8a898]/50">点击恒星探索</span>
        </div>
      </div>
    </div>
  );
}
