import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { prog, spr } from "../anim";
import { Field } from "../components/Field";
import { Wipe } from "../components/Kinetic";
import { C, F } from "../theme";

/** Odômetro: cada dígito rola até o valor final. */
const Odometer: React.FC<{ text: string; start: number; size: number }> = ({ text, start, size }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", fontFamily: F.display, fontWeight: 700, fontSize: size, lineHeight: 1, letterSpacing: "-0.03em" }}>
      {[...text].map((ch, i) => {
        if (!/\d/.test(ch)) return <span key={i} style={{ opacity: prog(f, start + 10, start + 20) }}>{ch}</span>;
        const target = parseInt(ch, 10);
        const turns = 2 + i;
        const s = spr(f, fps, start + i * 4, 22, 1.2, 70);
        const pos = s * (turns * 10 + target);
        return (
          <span key={i} style={{ display: "inline-block", height: size, overflow: "hidden", width: `${target === 1 ? 0.56 : 0.86}em`, textAlign: "center" }}>
            <span style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: `translateY(${-(pos % 10) * size}px)` }}>
              {Array.from({ length: 11 }).map((_, d) => (
                <span key={d} style={{ height: size, backgroundImage: `linear-gradient(90deg, ${C.sGreen}, ${C.sTeal}, ${C.sBlue})`, WebkitBackgroundClip: "text", color: "transparent" }}>{d % 10}</span>
              ))}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/** Proposta — encerramento do bloco 07 (TCC). Capa verdadeira do documento; sem foto da defesa nem comprovante. */
export const FrameTCC: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const doc = spr(f, fps, 4, 18, 1.1, 70);
  return (
    <AbsoluteFill>
      <Field glow={C.sGreen} glowX={70} glowY={50} glowOpacity={0.14} />
      <div style={{ position: "absolute", left: 170, top: 120, perspective: 1800 }}>
        <Img
          src={staticFile("privado/tcc_capa.png")}
          style={{ height: 840, borderRadius: 6, boxShadow: "0 60px 140px rgba(0,0,0,0.75)", transform: `rotateY(${(1 - doc) * 28 + 8}deg) rotateZ(${-1.5 * doc}deg) translateY(${(1 - doc) * 80}px)`, opacity: doc }}
        />
      </div>
      <div style={{ position: "absolute", left: 900, top: 170, width: 880 }}>
        <Wipe start={14} dur={20}>
          <div style={{ fontFamily: F.mono, fontSize: 16, letterSpacing: 3, color: C.sTeal }}>TRABALHO DE CONCLUSÃO DE CURSO · ENGENHARIA DE ENERGIA · UNILA</div>
        </Wipe>
        <Wipe start={22} dur={28}>
          <div style={{ fontFamily: F.text, fontSize: 33, lineHeight: 1.32, fontWeight: 600, color: C.text, marginTop: 18 }}>
            SEEDS: Desenvolvimento e Avaliação de um Simulador Modular Expansível com Gerenciamento Energético Hierárquico Baseado em MILP–MPC
          </div>
        </Wipe>
        <div style={{ marginTop: 56, display: "flex", alignItems: "flex-end", gap: 34 }}>
          <Odometer text="10,0" start={46} size={230} />
          <div style={{ paddingBottom: 36 }}>
            <Wipe start={86} dur={18}>
              <div style={{ fontFamily: F.display, fontSize: 36, fontWeight: 600, color: C.text }}>Aprovado</div>
              <div style={{ fontFamily: F.text, fontSize: 26, color: C.dim, marginTop: 6 }}>com nota máxima</div>
            </Wipe>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
