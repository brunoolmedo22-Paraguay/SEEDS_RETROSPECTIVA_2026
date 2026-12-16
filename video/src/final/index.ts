// Slides finais: um still por cena do filme, na ordem da sequência aprovada (revisão do filme v2).
// Papéis: A (títulos) · C (aplicativos e conteúdo denso) · B (imagem + texto). As frases-ponte (nexos) não têm still.
import React from "react";
import { A_Encerramento } from "../frames/AExtras";
import { F01_Capa, F02_Objetivos, F03_Literatura } from "./F_Inicio";
import { F04a_PapelVirtual, F04b_MatlabPython } from "./F_Implementacao";
import { F05_ENCOM, F06_CIM, F07_ModelLab } from "./F_Producao";
import { F08_EnergyMultimodel, F09_MILP } from "./F_Plataformas";
import { F10_SEEDS, F11_SEEDS_Config, F12_SEEDS_Partitura, F13_SEEDS_Analise } from "./F_SEEDS";
import { F14_TCC } from "./F14_TCC";
import { F15_Resultados, F16_Perspectivas } from "./F_Final";

export const FINAL: [string, React.FC][] = [
  ["F01-Capa", F01_Capa], // A
  ["F02-Objetivos", F02_Objetivos], // C
  ["F03-Fundamentacao", F03_Literatura], // B
  ["F04-PapelVirtual", F04a_PapelVirtual], // C
  ["F05-MatlabPython", F04b_MatlabPython], // C
  ["F06-ENCOM", F05_ENCOM], // B
  ["F07-CIM", F06_CIM], // B
  ["F08-ModelLab", F07_ModelLab], // C
  ["F09-EnergyMultimodel", F08_EnergyMultimodel], // C
  ["F10-MILP-MPC", F09_MILP], // C
  ["F11-SEEDS", F10_SEEDS], // A
  ["F12-SEEDS-Configuracao", F11_SEEDS_Config], // C
  ["F13-SEEDS-Partitura", F12_SEEDS_Partitura], // C
  ["F14-SEEDS-Analise", F13_SEEDS_Analise], // C
  ["F15-TCC", F14_TCC], // B
  ["F16-Resultados", F15_Resultados], // C
  ["F17-Perspectivas", F16_Perspectivas], // B
  ["F18-Encerramento", A_Encerramento], // A
];
