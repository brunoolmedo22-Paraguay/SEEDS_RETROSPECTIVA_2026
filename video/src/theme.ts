// Identidade visual "CAMPO" — ver docs/DIRECAO_ARTISTICA.md
export const C = {
  ink: "#06080C", // fundo
  ink2: "#0C1118",
  ink3: "#131A24",
  line: "rgba(160,190,220,0.14)",
  dim: "#7C8A9C",
  text: "#EEF2F6",
  paper: "#F3F1EC",
  paperInk: "#141820",
  // gradiente do emblema SEEDS (verde → azul-petróleo → azul)
  sGreen: "#7BC043",
  sTeal: "#1AA39A",
  sBlue: "#1F7FD0",
  // recursos — convenções da Partitura SEEDS
  grid: "#E5484D", // rede
  pv: "#F5A524", // fotovoltaica (âmbar)
  bat: "#8B5CF6", // bateria (violeta)
  wind: "#38A3E8", // eólica
  h2: "#14B8A6", // hidrogênio / PEMFC
  therm: "#EA6A2A", // térmica
  tar: "#22D3EE", // tarifa de importação (ciano)
  cost: "#C8794A", // custo (cobre)
};
export const SEEDS_GRAD = `linear-gradient(90deg, ${C.sGreen}, ${C.sTeal} 50%, ${C.sBlue})`;

export const F = {
  display: "Unbounded, sans-serif",
  text: "Inter, sans-serif",
  mono: "'JetBrains Mono', monospace",
};
export const W = 1920;
export const H = 1080;
export const FPS = 30;
