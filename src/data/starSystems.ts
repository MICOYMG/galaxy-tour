export interface StarSystemEntry {
  id: string;
  name: string;
  nameCN: string;
  angle: number;
  distance: number;
  armIndex: number;
  type: string;
  description: string;
  /** Special marker for non-standard entries like Galactic Core or Solar System */
  isSpecial?: "core" | "solar";
}

export const starSystems: StarSystemEntry[] = [
  {
    id: "solar",
    name: "Solar System",
    nameCN: "太阳系",
    angle: 0.45,
    distance: 8.5,
    armIndex: 0,
    type: "G-type main-sequence",
    description:
      "Our home star system, located in the Orion Arm approximately 26,000 light-years from the Galactic Center. Contains 8 planets with Earth being the only known planet to harbor life.",
    isSpecial: "solar",
  },
  {
    id: "alpha-centauri",
    name: "Alpha Centauri",
    nameCN: "比邻星",
    angle: 0.35,
    distance: 7.8,
    armIndex: 0,
    type: "Triple star system",
    description:
      "The closest star system to Earth at 4.37 light-years away. Consists of three stars: Alpha Centauri A, Alpha Centauri B, and Proxima Centauri — a red dwarf that hosts at least two known exoplanets.",
  },
  {
    id: "sirius",
    name: "Sirius",
    nameCN: "天狼星",
    angle: Math.PI / 2 + 0.42,
    distance: 10.2,
    armIndex: 1,
    type: "Binary star system",
    description:
      "The brightest star in Earth's night sky, located 8.6 light-years away. Sirius A is a main-sequence star twice as massive as the Sun, accompanied by white dwarf Sirius B.",
  },
  {
    id: "vega",
    name: "Vega",
    nameCN: "织女星",
    angle: Math.PI / 2 + 0.55,
    distance: 9.0,
    armIndex: 1,
    type: "A-type main-sequence",
    description:
      "One of the most studied stars, Vega is only 25 light-years away and was the first star after the Sun to be photographed. It has a debris disk suggesting a planetary system may be forming.",
  },
  {
    id: "betelgeuse",
    name: "Betelgeuse",
    nameCN: "参宿四",
    angle: Math.PI + 0.5,
    distance: 13.5,
    armIndex: 2,
    type: "Red supergiant",
    description:
      "A red supergiant star in Orion, about 640 light-years away. One of the largest stars visible to the naked eye, it's expected to explode as a supernova within the next 100,000 years.",
  },
  {
    id: "rigel",
    name: "Rigel",
    nameCN: "参宿七",
    angle: Math.PI + 0.38,
    distance: 12.0,
    armIndex: 2,
    type: "Blue supergiant",
    description:
      "The brightest star in Orion, Rigel is a blue supergiant approximately 860 light-years from Earth. It is about 120,000 times more luminous than the Sun.",
  },
  {
    id: "polaris",
    name: "Polaris",
    nameCN: "北极星",
    angle: (3 * Math.PI) / 2 + 0.6,
    distance: 14.0,
    armIndex: 3,
    type: "Cepheid variable",
    description:
      "The current North Star, Polaris is a multiple star system about 433 light-years away. It sits nearly directly above Earth's north rotational axis, making it a crucial navigational beacon.",
  },
  {
    id: "capella",
    name: "Capella",
    nameCN: "五车二",
    angle: (3 * Math.PI) / 2 + 0.3,
    distance: 11.5,
    armIndex: 3,
    type: "Binary star system",
    description:
      "The brightest star in Auriga, Capella is actually a system of four stars — two giant binary pairs — located about 43 light-years from Earth.",
  },
];
