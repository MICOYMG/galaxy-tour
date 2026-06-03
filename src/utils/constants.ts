export const CANVAS_CONFIG = {
  FOV: 45,
  NEAR: 0.1,
  FAR: 1000,
  CAMERA_INITIAL_Z: 14,
};

export const GALAXY_CONFIG = {
  ARM_COUNT: 4,         // classic spiral: 4 symmetric arms from center
  ARM_SPREAD: 0.30,
  CORE_RADIUS: 4.0,
  GALAXY_RADIUS: 22,
  PARTICLE_COUNT: 180000,
  ROTATION_SPEED: 0.00015,
};

export const COLORS = {
  CORE: { r: 1.0, g: 1.0, b: 0.96 },
  ARM: { r: 0.85, g: 0.84, b: 0.88 },
  ARM_HOT: { r: 1.0, g: 0.98, b: 1.0 },
  OUTER: { r: 0.35, g: 0.35, b: 0.40 },
  BACKGROUND: 0x080406,
};

export const ANIMATION = {
  ENTRY_DURATION: 2.5,
  TRANSITION_DURATION: 1.5,
  ENTRY_EASE: "power2.out",
};
