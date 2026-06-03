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
  periodEN: string;
  temperature: string;
  temperatureEN: string;
  type: string;
  typeEN: string;
  color: string;
  moons: number;
  hasRings: boolean;
}

export interface AsteroidBelt {
  id: string;
  name: string;
  nameCN: string;
  innerRadius: number;   // in the same space as orbit rings (rendered-radius)
  outerRadius: number;
  particleCount: number;
  color: string;
  opacity?: number;
  description: string;
  descriptionCN: string;
}

export interface StarSystemPlanets {
  starId: string;
  starName: string;
  starColor: string;
  planets: PlanetEntry[];
  asteroidBelts?: AsteroidBelt[];
}

// Solar System
export const solarSystem: StarSystemPlanets = {
  starId: "solar",
  starName: "Solar System",
  starColor: "#FFD700",
  asteroidBelts: [
    // Main asteroid belt (between Mars and Jupiter)
    {
      id: "main-belt",
      name: "Asteroid Belt",
      nameCN: "主小行星带",
      innerRadius: 3.4,
      outerRadius: 4.6,
      particleCount: 3000,
      color: "#A0B8CC",
      opacity: 0.6,
      description:
        "The Main Asteroid Belt is a vast ring of rocky debris and dwarf planets orbiting between Mars and Jupiter. With over 1 million known asteroids larger than 1 km, the total mass is only about 4% of the Moon. Ceres, the largest object, accounts for roughly one-third of the belt's entire mass.",
      descriptionCN:
        "主小行星带是位于火星与木星之间的巨大岩石碎屑环带，已知直径超过1公里的天体超过百万颗，但其总质量仅约为月球的4%。谷神星是其中最大的天体，占据了整个小行星带约三分之一的质量。",
    },
    // Kuiper belt (beyond Neptune)
    {
      id: "kuiper-belt",
      name: "Kuiper Belt",
      nameCN: "柯伊伯带",
      innerRadius: 8.8,
      outerRadius: 13.0,
      particleCount: 5000,
      color: "#8C9FB0",
      opacity: 0.35,
      description:
        "The Kuiper Belt extends beyond Neptune, stretching from 30 to 50 AU from the Sun. It contains hundreds of thousands of icy bodies, including Pluto, Haumea, and Makemake. This region is the source of short-period comets and represents a primordial remnant of the Solar System's formation.",
      descriptionCN:
        "柯伊伯带位于海王星轨道外侧，延伸至距太阳30至50天文单位。这里栖息着数十万颗冰质天体，冥王星、妊神星、鸟神星均源于此。该区域是短周期彗星的发源地，代表了太阳系形成之初的原始遗迹。",
    },
  ],
  planets: [
    {
      id: "mercury", name: "Mercury", nameCN: "水星",
      orbitRadius: 1.5, orbitSpeed: 4.15, size: 0.3,
      distanceAU: 0.39, distanceLY: 0.000006,
      period: "88 天", periodEN: "88 days", temperature: "-180°C to 430°C", temperatureEN: "-292°F to 800°F",
      type: "岩石行星", typeEN: "Terrestrial", color: "#C0C0C0", moons: 0, hasRings: false,
    },
    {
      id: "venus", name: "Venus", nameCN: "金星",
      orbitRadius: 2.2, orbitSpeed: 1.62, size: 0.6,
      distanceAU: 0.72, distanceLY: 0.000011,
      period: "225 天", periodEN: "225 days", temperature: "462°C (平均)", temperatureEN: "462°C (avg)",
      type: "岩石行星", typeEN: "Terrestrial", color: "#E8CDA0", moons: 0, hasRings: false,
    },
    {
      id: "earth", name: "Earth", nameCN: "地球",
      orbitRadius: 3.0, orbitSpeed: 1.0, size: 0.65,
      distanceAU: 1.0, distanceLY: 0.000016,
      period: "365 天", periodEN: "365 days", temperature: "15°C (平均)", temperatureEN: "15°C (avg)",
      type: "岩石行星", typeEN: "Terrestrial", color: "#4B9CD3", moons: 1, hasRings: false,
    },
    {
      id: "mars", name: "Mars", nameCN: "火星",
      orbitRadius: 3.8, orbitSpeed: 0.53, size: 0.4,
      distanceAU: 1.52, distanceLY: 0.000024,
      period: "687 天", periodEN: "687 days", temperature: "-65°C (平均)", temperatureEN: "-65°C (avg)",
      type: "岩石行星", typeEN: "Terrestrial", color: "#C1440E", moons: 2, hasRings: false,
    },
    {
      id: "jupiter", name: "Jupiter", nameCN: "木星",
      orbitRadius: 5.5, orbitSpeed: 0.084, size: 2.0,
      distanceAU: 5.2, distanceLY: 0.000082,
      period: "11.86 年", periodEN: "11.86 yr", temperature: "-110°C", temperatureEN: "-110°C",
      type: "气态巨行星", typeEN: "Gas Giant", color: "#C4B18E", moons: 95, hasRings: true,
    },
    {
      id: "saturn", name: "Saturn", nameCN: "土星",
      orbitRadius: 7.0, orbitSpeed: 0.034, size: 1.7,
      distanceAU: 9.54, distanceLY: 0.00015,
      period: "29.46 年", periodEN: "29.46 yr", temperature: "-140°C", temperatureEN: "-140°C",
      type: "气态巨行星", typeEN: "Gas Giant", color: "#F4D58D", moons: 146, hasRings: true,
    },
    {
      id: "uranus", name: "Uranus", nameCN: "天王星",
      orbitRadius: 8.5, orbitSpeed: 0.012, size: 1.2,
      distanceAU: 19.2, distanceLY: 0.0003,
      period: "84 年", periodEN: "84 yr", temperature: "-195°C", temperatureEN: "-195°C",
      type: "冰巨行星", typeEN: "Ice Giant", color: "#7EC8E3", moons: 27, hasRings: true,
    },
    {
      id: "neptune", name: "Neptune", nameCN: "海王星",
      orbitRadius: 10.0, orbitSpeed: 0.006, size: 1.15,
      distanceAU: 30.05, distanceLY: 0.00048,
      period: "164.8 年", periodEN: "164.8 yr", temperature: "-200°C", temperatureEN: "-200°C",
      type: "冰巨行星", typeEN: "Ice Giant", color: "#4169E1", moons: 16, hasRings: false,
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
      period: "11.2 天", periodEN: "11.2 days", temperature: "-39°C (估算)", temperatureEN: "-39°C (est.)",
      type: "类地行星", typeEN: "Earth-like", color: "#6BA368", moons: 0, hasRings: false,
    },
    {
      id: "proxima-c", name: "Proxima c", nameCN: "比邻星c",
      orbitRadius: 5.0, orbitSpeed: 0.5, size: 0.7,
      distanceAU: 1.5, distanceLY: 0.000024,
      period: "5.2 年", periodEN: "5.2 yr", temperature: "-234°C", temperatureEN: "-234°C",
      type: "超级地球", typeEN: "Super-Earth", color: "#8B9DC3", moons: 0, hasRings: false,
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
  "alnitak": {
    starId: "alnitak", starName: "Alnitak", starColor: "#87CEEB",
    planets: [],
  },
  "alnilam": {
    starId: "alnilam", starName: "Alnilam", starColor: "#B0E0FF",
    planets: [],
  },
  "mintaka": {
    starId: "mintaka", starName: "Mintaka", starColor: "#ADD8E6",
    planets: [],
  },
  "antares": {
    starId: "antares", starName: "Antares", starColor: "#FF4500",
    planets: [],
  },
  "arcturus": {
    starId: "arcturus", starName: "Arcturus", starColor: "#FFA500",
    planets: [],
  },
  "stephenson-2-18": {
    starId: "stephenson-2-18", starName: "Stephenson 2-18", starColor: "#DC143C",
    planets: [],
  },
  "uy-scuti": {
    starId: "uy-scuti", starName: "UY Scuti", starColor: "#FF6347",
    planets: [],
  },
  "nml-cygni": {
    starId: "nml-cygni", starName: "NML Cygni", starColor: "#B22222",
    planets: [],
  },
  "altair": {
    starId: "altair", starName: "Altair", starColor: "#F0F8FF",
    planets: [],
  },
};

export function getStarSystemData(starId: string): StarSystemPlanets | null {
  if (starId === "solar") return solarSystem;
  if (starId === "alpha-centauri") return alphaCentauriSystem;
  return otherSystems[starId] || null;
}
