export const earthTargets = {
  global: { label: "Global orientation", detail: "World view", lat: 19, lon: 20, distance: 4.2 },
  india: { label: "Target region: India", detail: "Indian subcontinent", lat: 22, lon: 79, distance: 3.65 },
  rajasthan: { label: "Target location: Rajasthan, India", detail: "Jaipur · 26.92° N / 75.82° E", lat: 26.92, lon: 75.82, distance: 3.15 },
} as const;

export type EarthTarget = keyof typeof earthTargets;

export type EarthSceneProps = {
  target: EarthTarget;
  revision: number;
  active: boolean;
  paused: boolean;
  interactive: boolean;
  onReady: () => void;
  onFailure: () => void;
};
