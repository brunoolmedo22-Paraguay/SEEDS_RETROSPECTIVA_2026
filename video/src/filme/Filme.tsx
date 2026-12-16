// O filme: as cenas aprovadas (slides finais) encadeadas numa TransitionSeries, com transições próprias,
// aproximação lenta de câmera, fade de entrada/saída e trilha original sintetizada por código.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming, TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { A_Encerramento } from "../frames/AExtras";
import { F01_Capa, F02_Objetivos, F03_Literatura } from "../final/F_Inicio";
import { F04a_PapelVirtual, F04b_MatlabPython } from "../final/F_Implementacao";
import { F05_ENCOM, F06_CIM, F07_ModelLab } from "../final/F_Producao";
import { F09_MILP } from "../final/F_Plataformas";
import { F10_SEEDS, F11_SEEDS_Config, F12_SEEDS_Partitura, F13_SEEDS_Analise } from "../final/F_SEEDS";
import { F14_TCC } from "../final/F14_TCC";
import { F15_Resultados, F16_Resumo } from "../final/F_Final";
import { Nexo } from "../final/motion2";
import { S_EM } from "./S_EM";
import { CENAS, INICIOS, TOTAL, transDe } from "./timeline";
import { Assinatura } from "../final/Assinatura";

const dur = (id: string) => CENAS.find((c) => c.id === id)!.dur;
const CENA: Record<string, React.ReactNode> = {
  capa: <F01_Capa nomeV={1} />,
  objetivos: <F02_Objetivos />,
  literatura: <F03_Literatura />,
  papel: <F04a_PapelVirtual />,
  matlab: <F04b_MatlabPython />,
  nexo_resultados: <Nexo dur={dur("nexo_resultados")} lines={["Estas implementações geraram", "resultados e produções *positivas*."]} sub="Destacamos:" />,
  encom: <F05_ENCOM />,
  cim: <F06_CIM />,
  nexo_python: <Nexo dur={dur("nexo_python")} lines={["O uso de *Python* permitiu criar plataformas", "focadas na *experiência do usuário*."]} />,
  modellab: <F07_ModelLab />,
  nexo_em: <Nexo dur={dur("nexo_em")} lines={["A primeira plataforma permitiu a simulação", "*individual* das bancadas, sem conversa entre elas."]} />,
  em: <S_EM />,
  milp: <F09_MILP film />,
  seeds: <F10_SEEDS film />,
  config: <F11_SEEDS_Config film />,
  partitura: <F12_SEEDS_Partitura film cont />,
  analise: <F13_SEEDS_Analise film cont />,
  nexo_tcc: <Nexo dur={dur("nexo_tcc")} lines={["O desenvolvimento do SEEDS tornou-se", "o meu *Trabalho de Conclusão de Curso*."]} />,
  tcc: <F14_TCC film />,
  resultados: <F15_Resultados />,
  resumo: <F16_Resumo />,
  encerramento: <A_Encerramento />,
};

/* ------------------------------------------------------------------ transições */
type P = Record<string, never>;
/** "apple": a cena que sai cresce levemente e desfoca; a que entra assenta de 98,5 % a 100 % ganhando nitidez. */
const Apple: React.FC<TransitionPresentationComponentProps<P>> = ({ children, presentationDirection, presentationProgress: p }) => {
  const out = presentationDirection === "exiting";
  const st: React.CSSProperties = out
    ? { opacity: 1 - Easing.in(Easing.quad)(p), transform: `scale(${1 + 0.035 * p})`, filter: p > 0.001 ? `blur(${10 * p}px)` : undefined }
    : { opacity: Easing.out(Easing.quad)(p), transform: `scale(${0.985 + 0.015 * p})`, filter: p < 0.999 ? `blur(${8 * (1 - p)}px)` : undefined };
  return <AbsoluteFill style={st}>{children}</AbsoluteFill>;
};
/** "cross": dissolução pura — a janela do aplicativo permanece no lugar e só o conteúdo muda. */
const Cross: React.FC<TransitionPresentationComponentProps<P>> = ({ children, presentationDirection, presentationProgress: p }) => (
  <AbsoluteFill style={{ opacity: presentationDirection === "exiting" ? 1 : interpolate(p, [0.2, 0.8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{children}</AbsoluteFill>
);
const apple = (): TransitionPresentation<P> => ({ component: Apple, props: {} as P });
const cross = (): TransitionPresentation<P> => ({ component: Cross, props: {} as P });
const EZ = Easing.bezier(0.65, 0, 0.35, 1);

/** Aproximação lenta e contínua da câmera ao longo da cena. */
const Camera: React.FC<{ dur: number; k: number; children: React.ReactNode }> = ({ dur, k, children }) => {
  const f = useCurrentFrame();
  const s = 1 + k * interpolate(f, [0, dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin) });
  return <AbsoluteFill style={{ transform: k ? `scale(${s})` : undefined }}>{children}</AbsoluteFill>;
};

export const FILME_TOTAL = TOTAL;

export const Filme: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const preto = Math.max(
    interpolate(f, [0, 18], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(f, [durationInFrames - 50, durationInFrames - 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) }),
  );
  // assinatura de autoria: entra na transição capa → objetivos e sai na transição resumo → encerramento
  const at = (id: string) => INICIOS[CENAS.findIndex((c) => c.id === id)];
  const a1 = at("objetivos"), a2 = at("encerramento"), tr = (id: string) => transDe(CENAS[CENAS.findIndex((c) => c.id === id)]);
  const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
  const assO = interpolate(f, [a1, a1 + tr("capa"), a2, a2 + tr("resumo")], [0, 1, 1, 0], cl);
  // sobre a água em tela cheia da cena da embarcação (escura) a assinatura clareia
  const p0 = at("papel"), p1 = at("matlab");
  const assC = interpolate(f, [p0 + 318, p0 + 352, p1 - 4, p1 + 12], [0, 1, 1, 0], cl);
  return (
    <AbsoluteFill style={{ background: "#F2F3F5" }}>
      <TransitionSeries>
        {CENAS.flatMap((c) => {
          const seq = (
            <TransitionSeries.Sequence key={c.id} durationInFrames={c.dur} name={c.id}>
              <Camera dur={c.dur} k={c.drift}>{CENA[c.id]}</Camera>
            </TransitionSeries.Sequence>
          );
          if (!c.saida) return [seq];
          return [seq, (
            <TransitionSeries.Transition key={`${c.id}-t`} presentation={c.saida === "cross" ? cross() : apple()} timing={linearTiming({ durationInFrames: transDe(c), easing: EZ })} />
          )];
        })}
      </TransitionSeries>
      <Assinatura v="limpo" o={assO} claro={assC} />
      <Audio src={staticFile("audio/trilha_filme.wav")} />
      <AbsoluteFill style={{ background: "#000", opacity: preto, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
