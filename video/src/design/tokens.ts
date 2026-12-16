// Sistema visual R02 — três direções claras (ver docs/DIRECAO_ARTISTICA_R02.md).
// Cada direção define tipografia, cores, superfícies e sombras; os componentes leem os tokens.

export type DirId = "A" | "B" | "C";

export type Tokens = {
  id: DirId;
  nome: string;
  bg: string; // fundo base
  ink: string; // texto principal
  ink2: string; // texto secundário
  ink3: string; // texto terciário
  hair: string; // linhas finas
  surface: string; // superfície sólida
  surface2: string; // superfície secundária
  glass: string; // material translúcido (camada funcional)
  accent: string; // cor de destaque da direção
  accentInk: string; // texto sobre accent
  radius: { s: number; m: number; l: number; xl: number };
  shadow: { s: string; m: string; l: string };
  font: { display: string; text: string; mono: string };
  display: { weight: number; tracking: string };
};

const SH = {
  s: "0 1px 2px rgba(16,24,40,0.05), 0 2px 8px rgba(16,24,40,0.05)",
  m: "0 1px 2px rgba(16,24,40,0.04), 0 8px 24px rgba(16,24,40,0.07), 0 24px 60px rgba(16,24,40,0.07)",
  l: "0 2px 4px rgba(16,24,40,0.04), 0 18px 50px rgba(16,24,40,0.10), 0 60px 140px rgba(16,24,40,0.12)",
};

export const DIR: Record<DirId, Tokens> = {
  // A — "Luz": palco de keynote, centrado, luz difusa, vidro na camada funcional.
  A: {
    id: "A", nome: "Luz",
    bg: "#F5F6F8", ink: "#1D1D1F", ink2: "#6E6E73", ink3: "#86868B", hair: "rgba(0,0,0,0.08)",
    surface: "#FFFFFF", surface2: "#F5F5F7", glass: "rgba(255,255,255,0.62)",
    accent: "#1872D6", accentInk: "#FFFFFF",
    radius: { s: 10, m: 16, l: 26, xl: 40 }, shadow: SH,
    font: { display: "Inter, sans-serif", text: "Inter, sans-serif", mono: "'JetBrains Mono', monospace" },
    display: { weight: 640, tracking: "-0.035em" },
  },
  // B — "Editorial": papel quente, grade rígida, alinhamento à esquerda, filete colorido.
  B: {
    id: "B", nome: "Editorial",
    bg: "#FAF9F6", ink: "#15181D", ink2: "#5C636E", ink3: "#7E848D", hair: "#E4E1DA",
    surface: "#FFFFFF", surface2: "#F3F1EC", glass: "rgba(255,255,255,0.8)",
    accent: "#1F5FA8", accentInk: "#FFFFFF",
    radius: { s: 8, m: 12, l: 18, xl: 26 }, shadow: SH,
    font: { display: "Manrope, sans-serif", text: "Inter, sans-serif", mono: "'JetBrains Mono', monospace" },
    display: { weight: 720, tracking: "-0.03em" },
  },
  // C — "Widgets": cinza agrupado do iOS, blocos (bento) com cantos amplos e números grandes.
  C: {
    id: "C", nome: "Widgets",
    bg: "#EEF0F4", ink: "#111318", ink2: "#5D6370", ink3: "#7E8592", hair: "rgba(17,19,24,0.08)",
    surface: "#FFFFFF", surface2: "#F6F7F9", glass: "rgba(255,255,255,0.7)",
    accent: "#0E4C92", accentInk: "#FFFFFF",
    radius: { s: 14, m: 22, l: 32, xl: 44 }, shadow: SH,
    font: { display: "'Plus Jakarta Sans', sans-serif", text: "Inter, sans-serif", mono: "'JetBrains Mono', monospace" },
    display: { weight: 760, tracking: "-0.035em" },
  },
};

// Recursos energéticos — convenções da Partitura SEEDS, ajustadas para fundo claro.
export const RES = {
  pv: { nome: "Fotovoltaica", cor: "#E89B0C", soft: "#FFF4DD" },
  bat: { nome: "Bateria", cor: "#7C4DDB", soft: "#F0EAFE" },
  wind: { nome: "Eólica", cor: "#1E8FD6", soft: "#E3F2FC" },
  h2: { nome: "Hidrogênio", cor: "#0E9E8E", soft: "#DFF5F2" },
  therm: { nome: "Térmica", cor: "#E2632A", soft: "#FDEBE2" },
  grid: { nome: "Rede", cor: "#D93B41", soft: "#FCE5E6" },
  load: { nome: "Demanda", cor: "#3A4250", soft: "#ECEEF1" },
  tar: { nome: "Tarifa", cor: "#0FA6C8", soft: "#E0F6FB" },
  cost: { nome: "Custo", cor: "#B86B3C", soft: "#F7EAE1" },
} as const;
export type ResId = keyof typeof RES;

export const SEEDS = { green: "#5BAE3C", teal: "#159A92", blue: "#1C79C9" };
export const W = 1920, H = 1080, FPS = 30;
