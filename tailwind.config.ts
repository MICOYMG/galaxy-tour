import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        rajdhani: ["Rajdhani", "sans-serif"],
        noto: ["Noto Sans SC", "sans-serif"],
      },
      colors: {
        space: {
          darkest: "#000010",
          darker: "#0A0A1A",
          dark: "#0D1117",
          accent: "#00D4FF",
          "accent-deep": "#0099CC",
          "accent-dark": "#006688",
          amber: "#FFB800",
          magenta: "#FF006E",
          green: "#00FF88",
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "breathe": "breathe 3s ease-in-out infinite",
        "spin-slow": "spin 120s linear infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "1", filter: "brightness(1)" },
          "50%": { opacity: "0.7", filter: "brightness(1.5)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
