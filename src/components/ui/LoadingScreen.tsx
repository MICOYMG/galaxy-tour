import { useState, useEffect } from "react";

interface LoadingScreenProps {
  transitionPhase: "idle" | "expanding" | "complete";
  onEnterClick: () => void;
}

export default function LoadingScreen({ transitionPhase, onEnterClick }: LoadingScreenProps) {
  const [clicked, setClicked] = useState(false);
  // Entrance animation: red dot scales up from galaxy-contract point, text fades in
  const [entranceActive, setEntranceActive] = useState(false);
  const [entranceComplete, setEntranceComplete] = useState(false);

  // Trigger entrance animation on mount
  useEffect(() => {
    const raf = requestAnimationFrame(() => setEntranceActive(true));
    const t = setTimeout(() => setEntranceComplete(true), 900);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, []);

  // When transition starts expanding, mark as clicked for visual feedback
  useEffect(() => {
    if (transitionPhase === "expanding") {
      setClicked(true);
    }
  }, [transitionPhase]);

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center cursor-pointer select-none"
      style={{
        opacity: 1,
        transition: "opacity 0.6s ease-out 0.1s",
        pointerEvents: transitionPhase === "expanding" ? "none" : "auto",
      }}
      onClick={() => {
        if (!clicked) {
          onEnterClick();
        }
      }}
    >
      {/* Breathing central light point - red dot (silver core) */}
      <div
        className="relative mb-12"
        style={{
          transform: entranceActive ? "scale(1)" : "scale(0)",
          opacity: entranceActive ? 1 : 0,
          transition: "transform 0.7s cubic-bezier(0.34,1.56,0.64,1), opacity 0.5s ease-out",
          willChange: "transform, opacity",
        }}
      >
        {/* Outer pulse ring */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            width: 80,
            height: 80,
            marginLeft: -36,
            marginTop: -36,
            background: "radial-gradient(circle, rgba(232,64,58,0.15) 0%, transparent 70%)",
            animation: !entranceComplete
              ? "none"
              : !clicked
                ? "breathePulse 3s ease-in-out infinite"
                : "warpRing 0.8s ease-out forwards",
            opacity: !entranceComplete ? 0.3 : clicked ? 1 : 0.3,
          }}
        />
        {/* Middle glow */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            width: 24,
            height: 24,
            marginLeft: -8,
            marginTop: -8,
            background: "radial-gradient(circle, rgba(255,100,70,0.30) 0%, rgba(232,64,58,0.12) 70%)",
            animation: !entranceComplete
              ? "none"
              : !clicked
                ? "breatheGlow 2.5s ease-in-out infinite"
                : "warpGlow 0.8s ease-out forwards",
          }}
        />
        {/* Core dot - the red "silver core" */}
        <div
          className="rounded-full"
          style={{
            width: 8,
            height: 8,
            marginLeft: 0,
            marginTop: 0,
            background: "radial-gradient(circle, rgba(255,200,170,1) 0%, rgba(232,80,58,0.9) 50%, transparent 100%)",
            boxShadow: "0 0 12px 3px rgba(232,64,58,0.30), 0 0 25px 6px rgba(180,30,10,0.12)",
            animation: !entranceComplete
              ? "none"
              : !clicked
                ? "coreFlicker 4s ease-in-out infinite"
                : "coreWarp 0.8s ease-out forwards",
          }}
        />
      </div>

      {/* Hint text — fades in with staggered delay, unified breathing */}
      {!clicked ? (
        <div
          className="text-center"
          style={{
            opacity: entranceActive ? 1 : 0,
            transition: "opacity 0.5s ease-out 0.35s",
          }}
        >
          <p
            className="font-orbitron text-sm tracking-[0.3em] uppercase mb-1"
            style={{ color: "rgba(232,100,60,0.60)", animation: entranceComplete ? "textBreath 3s ease-in-out infinite" : "none" }}
          >
            MILKY WAY
          </p>
          <p
            className="font-noto text-[10px] tracking-wider mb-1"
            style={{ color: "rgba(220,110,80,0.45)", animation: entranceComplete ? "textBreath 3s ease-in-out infinite" : "none" }}
          >
            银河系
          </p>
          <p
            className="font-rajdhani text-xs tracking-wider"
            style={{ color: "rgba(200,90,50,0.35)", animation: entranceComplete ? "textBreath 3s ease-in-out infinite" : "none" }}
          >
            点击进入
          </p>
        </div>
      ) : null}

      {/* CSS keyframes */}
      <style>{`
        @keyframes breathePulse {
          0%, 100% { transform: scale(0.85); opacity: 0.10; }
          50% { transform: scale(1.15); opacity: 0.28; }
        }
        @keyframes breatheGlow {
          0%, 100% { transform: scale(0.9); opacity: 0.22; }
          50% { transform: scale(1.1); opacity: 0.48; }
        }
        @keyframes coreFlicker {
          0%, 100% { opacity: 0.7; transform: scale(0.95); }
          30% { opacity: 1.0; transform: scale(1.02); }
          60% { opacity: 0.75; transform: scale(0.97); }
        }
        @keyframes textBreath {
          0%, 100% { opacity: 0.30; }
          50% { opacity: 0.60; }
        }
        @keyframes warpRing {
          0% { transform: scale(1); opacity: 0.30; }
          20% { transform: scale(1.3); opacity: 0.80; }
          100% { transform: scale(0); opacity: 0; }
        }
        @keyframes warpGlow {
          0% { transform: scale(1); opacity: 0.45; }
          15% { transform: scale(1.5); opacity: 1.0; }
          100% { transform: scale(0); opacity: 0; }
        }
        @keyframes coreWarp {
          0% { transform: scale(1); opacity: 0.8; }
          15% { transform: scale(1.8); opacity: 1.0; }
          100% { transform: scale(0); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
