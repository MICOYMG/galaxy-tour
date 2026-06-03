export interface PlanetEntry {
  id: string;
  name: string;
  nameCN: string;
  orbitRadius: number;
  orbitSpeed: number;
  size: number;
  distanceAU: number;
  distanceLY: number;
  period: string;
  temperature: string;
  type: string;
  color: string;
  moons: number;
  hasRings: boolean;
}

export interface StarSystemPlanets {
  starId: string;
  starName: string;
  starColor: string;
  planets: PlanetEntry[];
}

// Solar System
export const solarSystem: StarSystemPlanets = {
  starId: "solar",
  starName: "Solar System",
  starColor: "#FFD700",
  planets: [
    {
      id: "mercury", name: "Mercury", nameCN: "水星",
      orbitRadius: 1.5, orbitSpeed: 4.15, size: 0.3,
      distanceAU: 0.39, distanceLY: 0.000006,
      period: "88 天", temperature: "-180°C to 430°C",
      type: "岩石行星", color: "#C0C0C0", moons: 0, hasRings: false,
    },
    {
      id: "venus", name: "Venus", nameCN: "金星",
      orbitRadius: 2.2, orbitSpeed: 1.62, size: 0.6,
      distanceAU: 0.72, distanceLY: 0.000011,
      period: "225 天", temperature: "462°C (平均)",
      type: "岩石行星", color: "#E8CDA0", moons: 0, hasRings: false,
    },
    {
      id: "earth", name: "Earth", nameCN: "地球",
      orbitRadius: 3.0, orbitSpeed: 1.0, size: 0.65,
      distanceAU: 1.0, distanceLY: 0.000016,
      period: "365 天", temperature: "15°C (平均)",
      type: "岩石行星", color: "#4B9CD3", moons: 1, hasRings: false,
    },
    {
      id: "mars", name: "Mars", nameCN: "火星",
      orbitRadius: 3.8, orbitSpeed: 0.53, size: 0.4,
      distanceAU: 1.52, distanceLY: 0.000024,
      period: "687 天", temperature: "-65°C (平均)",
      type: "岩石行星", color: "#C1440E", moons: 2, hasRings: false,
    },
    {
      id: "jupiter", name: "Jupiter", nameCN: "木星",
      orbitRadius: 5.5, orbitSpeed: 0.084, size: 2.0,
      distanceAU: 5.2, distanceLY: 0.000082,
      period: "11.86 年", temperature: "-110°C",
      type: "气态巨行星", color: "#C4B18E", moons: 95, hasRings: true,
    },
    {
      id: "saturn", name: "Saturn", nameCN: "土星",
      orbitRadius: 7.0, orbitSpeed: 0.034, size: 1.7,
      distanceAU: 9.54, distanceLY: 0.00015,
      period: "29.46 年", temperature: "-140°C",
      type: "气态巨行星", color: "#F4D58D", moons: 146, hasRings: true,
    },
    {
      id: "uranus", name: "Uranus", nameCN: "天王星",
      orbitRadius: 8.5, orbitSpeed: 0.012, size: 1.2,
      distanceAU: 19.2, distanceLY: 0.0003,
      period: "84 年", temperature: "-195°C",
      type: "冰巨行星", color: "#7EC8E3", moons: 27, hasRings: true,
    },
    {
      id: "neptune", name: "Neptune", nameCN: "海王星",
      orbitRadius: 10.0, orbitSpeed: 0.006, size: 1.15,
      distanceAU: 30.05, distanceLY: 0.00048,
      period: "164.8 年", temperature: "-200°C",
      type: "冰巨行星", color: "#4169E1", moons: 16, hasRings: false,
    },
  ],
};

// Alpha Centauri
export const alphaCentauriSystem: StarSystemPlanets = {
  starId: "alpha-centauri",
  starName: "Alpha Centauri",
  starColor: "#FFF8DC",
  planets: [
    {
      id: "proxima-b", name: "Proxima b", nameCN: "比邻星b",
      orbitRadius: 2.5, orbitSpeed: 2.5, size: 0.4,
      distanceAU: 0.05, distanceLY: 0.0000008,
      period: "11.2 天", temperature: "-39°C (估算)",
      type: "类地行星", color: "#6BA368", moons: 0, hasRings: false,
    },
    {
      id: "proxima-c", name: "Proxima c", nameCN: "比邻星c",
      orbitRadius: 5.0, orbitSpeed: 0.5, size: 0.7,
      distanceAU: 1.5, distanceLY: 0.000024,
      period: "5.2 年", temperature: "-234°C",
      type: "超级地球", color: "#8B9DC3", moons: 0, hasRings: false,
    },
  ],
};

// Pre-defined planet data for other systems (simplified)
export const otherSystems: Record<string, StarSystemPlanets> = {
  "sirius": {
    starId: "sirius", starName: "Sirius", starColor: "#F0F8FF",
    planets: [],
  },
  "vega": {
    starId: "vega", starName: "Vega", starColor: "#E6E6FA",
    planets: [],
  },
  "betelgeuse": {
    starId: "betelgeuse", starName: "Betelgeuse", starColor: "#FF6347",
    planets: [],
  },
  "rigel": {
    starId: "rigel", starName: "Rigel", starColor: "#87CEEB",
    planets: [],
  },
  "polaris": {
    starId: "polaris", starName: "Polaris", starColor: "#FFFACD",
    planets: [],
  },
  "capella": {
    starId: "capella", starName: "Capella", starColor: "#FFDAB9",
    planets: [],
  },
};

export function getStarSystemData(starId: string): StarSystemPlanets | null {
  if (starId === "solar") return solarSystem;
  if (starId === "alpha-centauri") return alphaCentauriSystem;
  return otherSystems[starId] || null;
}
