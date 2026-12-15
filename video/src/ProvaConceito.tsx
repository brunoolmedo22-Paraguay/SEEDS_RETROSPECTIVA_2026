import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import cues from "./cues.json";
import { Capa } from "./scenes/Capa";
import { EnergyMultimodel } from "./scenes/EnergyMultimodel";
import { Integracao } from "./scenes/Integracao";
import { C } from "./theme";

/** Missão 01 — prova de conceito: capa → Energy Multimodel → integração MILP–MPC → SEEDS. */
export const ProvaConceito: React.FC<{ trilha: boolean }> = ({ trilha }) => (
  <AbsoluteFill style={{ background: C.ink }}>
    <Sequence from={cues.capa.from} durationInFrames={cues.capa.dur} name="01 Capa">
      <Capa exitAt={cues.em.from - cues.capa.from - 6} />
    </Sequence>
    <Sequence from={cues.em.from} durationInFrames={cues.em.dur} name="05 Energy Multimodel">
      <EnergyMultimodel tabs={cues.em.tabs} exitAt={cues.integ.from - cues.em.from} />
    </Sequence>
    <Sequence from={cues.integ.from} durationInFrames={cues.integ.dur} name="06 MILP–MPC → SEEDS">
      <Integracao seedsAt={178} />
    </Sequence>
    {trilha ? <Audio src={staticFile("audio/trilha_poc.wav")} /> : null}
  </AbsoluteFill>
);
