import { Easing, interpolate, spring } from "remotion";

// Movimento R02 — molas criticamente amortecidas (sem "quique"), inspiradas nas animações do iOS/macOS.
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const SPRING = {
  smooth: { damping: 200, mass: 1, stiffness: 120 }, // transições de layout
  gentle: { damping: 26, mass: 1, stiffness: 90 }, // entradas de superfície
  snappy: { damping: 30, mass: 0.6, stiffness: 220 }, // controles (abas, botões)
};
export const sp = (f: number, fps: number, delay = 0, cfg: keyof typeof SPRING = "gentle", dur?: number) =>
  spring({ frame: f - delay, fps, config: SPRING[cfg], durationInFrames: dur });

export const ease = Easing.bezier(0.25, 0.1, 0.25, 1); // "ease" padrão do sistema
export const easeOutQuint = Easing.bezier(0.22, 1, 0.36, 1);
export const prog = (f: number, a: number, b: number, e = easeOutQuint) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: e });
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Entrada padrão de elemento: sobe 24 px, desfoque progressivo → nítido, opacidade. */
export const enter = (t: number, dy = 24, blur = 10): React.CSSProperties => ({
  opacity: Math.min(1, t * 1.25),
  transform: `translateY(${(1 - t) * dy}px)`,
  filter: blur && t < 1 ? `blur(${(1 - t) * blur}px)` : undefined,
});

export const mixColor = (c1: string, c2: string, t: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return "#" + a.map((v, i) => Math.round(mix(v, b[i], t)).toString(16).padStart(2, "0")).join("");
};
