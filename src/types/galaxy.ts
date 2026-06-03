export interface GalaxyConfig {
  armCount: number;
  armSpread: number;
  coreRadius: number;
  galaxyRadius: number;
  particleCount: number;
  rotationSpeed: number;
}

export interface StarSystemData {
  id: string;
  name: string;
  nameCN: string;
  angle: number;
  distance: number;
  armIndex: number;
  type: string;
  description: string;
}

export interface PlanetData {
  id: string;
  name: string;
  nameCN: string;
  orbitRadius: number;
  orbitSpeed: number;
  size: number;
  distanceLY: number;
  period: number;
  type: string;
}

export type ViewMode = "galaxy" | "starsystem" | "transition";
