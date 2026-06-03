import { starSystems, StarSystemEntry } from "./starSystems";

export interface ScienceArticle {
  title: string;
  titleCN: string;
  content: string;
  imageUrl: string;
  imageCaption: string;
  quickFacts: Array<{ label: string; value: string }>;
}

const articles: Record<string, ScienceArticle> = {
  "galactic-core": {
    title: "Galactic Core",
    titleCN: "银河系中心",
    content:
      "The Galactic Center is the rotational center of the Milky Way galaxy, located approximately 26,000 light-years from Earth in the direction of the constellation Sagittarius. At its heart lies Sagittarius A* (Sgr A*), a supermassive black hole with a mass equivalent to approximately 4.3 million Suns, confirmed by decades of observations tracking the orbits of stars around it.\n\nSurrounding Sgr A* is an extremely dense region of stars, gas, and dust. The central parsec contains over a million stars — a density millions of times greater than in our solar neighborhood. Massive star clusters such as the Arches and Quintuplet clusters reside here, containing some of the most massive and luminous stars known.\n\nThe core is shrouded in visible light by dense dust lanes, but infrared and radio observations have revealed its dynamic nature. Powerful magnetic fields thread through the region, and occasional X-ray flares are detected, likely caused by material falling into the black hole. In 2022, the Event Horizon Telescope collaboration released the first image of Sgr A*, confirming its shadow against the glowing accretion disk.\n\nThe Galactic Center is one of the most extreme environments in the Milky Way — a natural laboratory for studying black hole physics, stellar dynamics, and the evolution of galactic nuclei.",
    imageUrl: "https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=600&q=80",
    imageCaption: "Galactic Center — EHT / NASA / Chandra",
    quickFacts: [
      { label: "Distance", value: "26,000 light-years" },
      { label: "Central Object", value: "Sgr A* (SMBH)" },
      { label: "Black Hole Mass", value: "4.3 million M☉" },
      { label: "Star Density", value: ">1 million stars/pc³" },
      { label: "Constellation", value: "Sagittarius" },
    ],
  },
  "solar": {
    title: "Our Solar System",
    titleCN: "我们的太阳系",
    content:
      "The Solar System formed approximately 4.6 billion years ago from the gravitational collapse of a giant molecular cloud. The vast majority of the system's mass is in the Sun, with most of the remaining mass contained in Jupiter. The four inner terrestrial planets — Mercury, Venus, Earth, and Mars — are primarily composed of rock and metal. The four outer giant planets are substantially more massive: Jupiter and Saturn are gas giants, while Uranus and Neptune are ice giants.\n\nEarth is unique in the Solar System as the only known planet to harbor life. The system also contains the asteroid belt between Mars and Jupiter, the Kuiper Belt beyond Neptune, and the distant Oort Cloud, home to long-period comets. NASA's Voyager 1, launched in 1977, became the first human-made object to enter interstellar space in 2012.",
    imageUrl: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=600&q=80",
    imageCaption: "Solar System Composite — NASA/JPL",
    quickFacts: [
      { label: "Age", value: "4.6 billion years" },
      { label: "Stars", value: "1 (G-type)" },
      { label: "Planets", value: "8" },
      { label: "Distance to GC", value: "26,000 ly" },
      { label: "Orbital Period", value: "225-250 million years" },
    ],
  },
  "alpha-centauri": {
    title: "Alpha Centauri System",
    titleCN: "半人马座α星系",
    content:
      "Alpha Centauri is the closest star system to the Solar System at 4.37 light-years away. It is a triple star system consisting of Alpha Centauri A (Rigil Kentaurus), Alpha Centauri B (Toliman), and Proxima Centauri — a small, faint red dwarf. Proxima Centauri is actually the closest of the three, at 4.24 light-years, making it the nearest known star to the Sun.\n\nIn 2016, astronomers discovered Proxima b, an Earth-sized exoplanet orbiting within Proxima Centauri's habitable zone. This discovery sparked tremendous excitement in the search for extraterrestrial life. More recently, a second candidate planet, Proxima c, was identified — a super-Earth or mini-Neptune orbiting much farther out. The breakthrough Starshot initiative aims to send tiny light-sail spacecraft to the Alpha Centauri system within a generation.",
    imageUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&q=80",
    imageCaption: "Alpha Centauri — ESO/DSS",
    quickFacts: [
      { label: "Distance", value: "4.37 light-years" },
      { label: "Stars", value: "3 (triple system)" },
      { label: "Known Planets", value: "2+" },
      { label: "Habitable Zone", value: "Yes (Proxima b)" },
      { label: "Star Types", value: "G2V, K1V, M5.5Ve" },
    ],
  },
};

export function getScienceArticle(starId: string): ScienceArticle | null {
  return articles[starId] || null;
}

export function getStarSystemInfo(starId: string): StarSystemEntry | null {
  if (starId === "galactic-core") {
    return {
      id: "galactic-core",
      name: "Galactic Core",
      nameCN: "银核",
      angle: 0,
      distance: 0,
      armIndex: -1,
      type: "Supermassive Black Hole",
      description:
        "The Galactic Center is the rotational center of the Milky Way, home to Sagittarius A* — a supermassive black hole with a mass of approximately 4.3 million solar masses. Surrounded by dense star clusters, gas clouds, and intense radiation, it is one of the most energetic regions in our galaxy.",
      isSpecial: "core",
    };
  }
  return starSystems.find((s) => s.id === starId) || null;
}
