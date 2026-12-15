import { C } from "./theme";

// Bancadas da Energy Multimodel — identidade transcrita das capturas reais
// (ACERVO/05_ENERGY_MULTIMODEL, EnergyMultimodelv1.5 @ 507a4bd).
export type Card = { img: string; x: number; y: number; w: number; h: number };
export type Bancada = {
  id: string; tab: string; nome: string; sub: string; cor: string; side: string; side2: string;
  nav: string[]; ativo: number; cards: Card[];
};

// Área de conteúdo da janela: 1230 × 690 px (coordenadas locais dos cartões).
// Área de conteúdo da janela: 1250 × 770 px (coordenadas locais dos cartões, em px de tela).
export const BANCADAS: Bancada[] = [
  {
    id: "solar", tab: "Solar", nome: "SOLAR", sub: "MULTI-MODEL ENGINE", cor: C.pv, side: "#203242", side2: "#1A2A38",
    nav: ["Visão geral", "Entrada", "Modelos", "Comparação", "Exportação"], ativo: 3,
    cards: [
      { img: "em/solar_titulo.png", x: 28, y: 26, w: 300, h: 118 },
      { img: "em/solar_config.png", x: 28, y: 158, w: 300, h: 371 },
      { img: "em/solar_kpis.png", x: 350, y: 26, w: 872, h: 122 },
      { img: "em/solar_curva.png", x: 350, y: 158, w: 872, h: 391 },
      { img: "em/solar_energia.png", x: 28, y: 566, w: 384, h: 312 },
      { img: "em/solar_eficiencia.png", x: 432, y: 566, w: 384, h: 312 },
      { img: "em/solar_diferenca.png", x: 836, y: 566, w: 384, h: 312 },
    ],
  },
  {
    id: "bateria", tab: "Bateria", nome: "BATERIA", sub: "DYNAMIC STORAGE MODELS", cor: C.bat, side: "#2A2238", side2: "#221C2E",
    nav: ["Visão geral", "Simulação", "Comparação", "Exportação"], ativo: 1,
    cards: [
      { img: "em/bateria_titulo.png", x: 28, y: 26, w: 560, h: 147 },
      { img: "em/bateria_config.png", x: 28, y: 190, w: 180, h: 601 },
      { img: "em/bateria_perfil.png", x: 226, y: 190, w: 362, h: 648 },
      { img: "em/bateria_resultado.png", x: 612, y: 26, w: 610, h: 179 },
      { img: "em/bateria_graficos.png", x: 612, y: 222, w: 610, h: 141 },
    ],
  },
  {
    id: "eolica", tab: "Eólica", nome: "EÓLICA", sub: "POWER CURVE ENGINE", cor: C.wind, side: "#1F3141", side2: "#192836",
    nav: ["Visão geral", "Simulação", "Catálogo de aerogeradores", "Exportação"], ativo: 1,
    cards: [
      { img: "em/eolica_titulo.png", x: 28, y: 26, w: 760, h: 148 },
      { img: "em/eolica_config.png", x: 28, y: 192, w: 250, h: 895 },
      { img: "em/eolica_dados.png", x: 298, y: 192, w: 250, h: 363 },
      { img: "em/eolica_execucao.png", x: 820, y: 26, w: 300, h: 1100 },
    ],
  },
  {
    id: "h2", tab: "Hidrogênio", nome: "HIDROGÊNIO", sub: "PEMFC · ~66 kW", cor: C.h2, side: "#183239", side2: "#13282E",
    nav: ["Visão geral", "Simulação", "Caracterização", "Exportação"], ativo: 1,
    cards: [
      { img: "em/h2_titulo.png", x: 28, y: 26, w: 1194, h: 118 },
      { img: "em/h2_config.png", x: 28, y: 160, w: 420, h: 462 },
      { img: "em/h2_perfil.png", x: 468, y: 160, w: 754, h: 456 },
      { img: "em/h2_resultado.png", x: 28, y: 640, w: 1194, h: 135 },
    ],
  },
  {
    id: "termica", tab: "Térmica", nome: "TÉRMICA", sub: "OPERATION + COST ENGINE", cor: C.therm, side: "#32261F", side2: "#2A1F19",
    nav: ["Visão geral", "Simulação", "Exportação"], ativo: 1,
    cards: [
      { img: "em/termica_modo.png", x: 28, y: 26, w: 1194, h: 65 },
      { img: "em/termica_recurso.png", x: 28, y: 108, w: 540, h: 793 },
      { img: "em/termica_programa.png", x: 590, y: 108, w: 632, h: 794 },
    ],
  },
];

export const CONTENT_W = 1250;
export const CONTENT_H = 770;
export const scrollOf = (b: Bancada) => Math.max(0, Math.max(...b.cards.map((c) => c.y + c.h)) + 28 - CONTENT_H);

// Geometria da janela (compartilhada com a cena de integração para a continuidade das abas).
export const WIN = { x: 170, y: 196, w: 1580, h: 840, bar: 56, side: 300 };
export const TAB = { x0: WIN.x + 330, w: 168, gap: 8, h: 40 };
export const tabRect = (i: number) => ({ x: TAB.x0 + i * (TAB.w + TAB.gap), y: WIN.y + (WIN.bar - TAB.h) / 2, w: TAB.w, h: TAB.h });
