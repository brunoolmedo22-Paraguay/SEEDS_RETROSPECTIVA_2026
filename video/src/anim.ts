import { Easing, interpolate, spring } from "remotion";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1); // expo-out
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const easeIn = Easing.bezier(0.7, 0, 0.84, 0);

/** 0→1 entre dois frames com easing (padrão expo-out). */
export const prog = (f: number, a: number, b: number, ease = easeOut) =>
  interpolate(f, [a, b], [0, 1], { ...clamp, easing: ease });

export const spr = (f: number, fps: number, delay = 0, damping = 18, mass = 0.8, stiffness = 120) =>
  spring({ frame: f - delay, fps, config: { damping, mass, stiffness } });

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Interpola cores #rrggbb. */
export const mixColor = (c1: string, c2: string, t: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return "#" + a.map((v, i) => Math.round(mix(v, b[i], t)).toString(16).padStart(2, "0")).join("");
};

/** Pseudoaleatório determinístico. */
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
