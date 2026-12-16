import React from "react";
import { Composition } from "remotion";
import { ensureFonts } from "./fonts";
import { FPS, H, W } from "./design/tokens";
import { A_Capa, A_EM, A_TCC } from "./frames/A";
import { B_Capa, B_EM, B_TCC } from "./frames/B";
import { C_Capa, C_EM, C_TCC } from "./frames/C";
import { A_Encerramento, A_MILP, A_CIM, A_ENCOM } from "./frames/AExtras";
import { FINAL } from "./final";
import { Filme, FILME_TOTAL } from "./filme/Filme";
import { durDoStill } from "./filme/timeline";
import { PropAssinatura, PropCapa } from "./propostas/Propostas";

ensureFonts();

// R02 — frames de direção de arte (cada composição tem uma entrada curta; o still oficial é o último frame).
const FRAMES: [string, React.FC][] = [
  ["A-Capa", A_Capa], ["A-EnergyMultimodel", A_EM], ["A-TCC", A_TCC],
  ["B-Capa", B_Capa], ["B-EnergyMultimodel", B_EM], ["B-TCC", B_TCC],
  ["C-Capa", C_Capa], ["C-EnergyMultimodel", C_EM], ["C-TCC", C_TCC],
  // extras na direção A
  ["A-Encerramento", A_Encerramento], ["A-MILP-MPC", A_MILP], ["A-Producao-CIM", A_CIM], ["A-Producao-ENCOM", A_ENCOM],
];

export const RemotionRoot: React.FC = () => (
  <>
    {/* filme completo (~3 min) */}
    <Composition id="Filme" component={Filme} durationInFrames={FILME_TOTAL} fps={FPS} width={W} height={H} />
    {/* slides finais: cada still é o último frame da cena correspondente do filme */}
    {FINAL.map(([id, C]) => (
      <Composition key={id} id={id} component={C} durationInFrames={durDoStill(id)} fps={FPS} width={W} height={H} />
    ))}
    {/* propostas para aprovação (assinatura e capa) */}
    <Composition id="Prop-Assinatura" component={PropAssinatura} durationInFrames={7410} fps={FPS} width={W} height={H} defaultProps={{ v: "limpo" as const }} />
    <Composition id="Prop-Capa" component={PropCapa} durationInFrames={210} fps={FPS} width={W} height={H} defaultProps={{ nomeV: 1 }} />
    {FRAMES.map(([id, C]) => (
      <Composition key={id} id={id} component={C} durationInFrames={120} fps={FPS} width={W} height={H} />
    ))}
  </>
);
