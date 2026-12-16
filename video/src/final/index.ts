// Slides finais (missão 02): um still por momento crítico do filme, na ordem da sequência aprovada.
// Papéis: A (títulos) · C (aplicativos e conteúdo denso) · B (imagem + texto).
import React from "react";
import { A_Capa } from "../frames/A";
import { A_Encerramento } from "../frames/AExtras";
import { F02_Objetivos, F03_Fundamentacao, F04_Computacional } from "./F_Abertura";
import { F05_ENCOM, F06_CIM, F07_ModelLab } from "./F_Producao";
import { F08_EnergyMultimodel, F09_MILP } from "./F_Plataformas";
import { F10_SEEDS, F11_SEEDS_Config, F12_SEEDS_Partitura, F13_SEEDS_Analise } from "./F_SEEDS";
import { F14_TCC } from "./F14_TCC";
import { F15_Resultados, F16_Perspectivas } from "./F_Final";

export const FINAL: [string, React.FC][] = [
  ["F01-Capa", A_Capa], // A
  ["F02-Objetivos", F02_Objetivos], // C
  ["F03-Fundamentacao", F03_Fundamentacao], // B
  ["F04-Computacional", F04_Computacional], // C
  ["F05-ENCOM", F05_ENCOM], // B
  ["F06-CIM", F06_CIM], // B
  ["F07-ModelLab", F07_ModelLab], // C
  ["F08-EnergyMultimodel", F08_EnergyMultimodel], // C
  ["F09-MILP-MPC", F09_MILP], // C
  ["F10-SEEDS", F10_SEEDS], // A
  ["F11-SEEDS-Configuracao", F11_SEEDS_Config], // C
  ["F12-SEEDS-Partitura", F12_SEEDS_Partitura], // C
  ["F13-SEEDS-Analise", F13_SEEDS_Analise], // C
  ["F14-TCC", F14_TCC], // B
  ["F15-Resultados", F15_Resultados], // C
  ["F16-Perspectivas", F16_Perspectivas], // B
  ["F17-Encerramento", A_Encerramento], // A
];
