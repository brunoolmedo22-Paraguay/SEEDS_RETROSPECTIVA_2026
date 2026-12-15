import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { prog } from "../anim";
import { Field } from "../components/Field";
import { Kinetic, Wipe } from "../components/Kinetic";
import { LogoPlate } from "../components/Logos";
import { C, F } from "../theme";
import { Orbit } from "./Capa";

/** Proposta — encerramento institucional (bloco 08). CNPq e logos em destaque; ano secundário. */
export const FrameEncerramento: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Field glowX={50} glowY={30} glowOpacity={0.16} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.35 * prog(f, 0, 40) }}>
        <Orbit cx={1560} cy={250} start={0} scale={0.7} />
      </div>
      <div style={{ position: "absolute", left: 150, top: 110, fontFamily: F.display, fontWeight: 650, fontSize: 112, color: C.text, letterSpacing: "-0.02em" }}>
        <Kinetic text="Obrigado por assistir!" start={6} stagger={1.4} />
      </div>
      <div style={{ position: "absolute", left: 156, top: 290 }}>
        <Wipe start={34} dur={22}>
          <div style={{ fontFamily: F.text, fontSize: 36, fontWeight: 650, color: C.text }}>Bruno Manuel Olmedo Chávez</div>
          <div style={{ fontFamily: F.mono, fontSize: 19, letterSpacing: 3, color: C.dim, marginTop: 10 }}>TIME DE MODELAGEM · PROJETO BOAT_H2</div>
        </Wipe>
      </div>
      <div style={{ position: "absolute", left: 156, top: 450, width: 1610 }}>
        <Wipe start={50} dur={26}>
          <div style={{ borderLeft: `4px solid ${C.sTeal}`, paddingLeft: 32 }}>
            <div style={{ fontFamily: F.text, fontSize: 30, color: "#C9D3DD" }}>Agradecimento ao CNPq pelo apoio financeiro</div>
            <div style={{ fontFamily: F.display, fontSize: 62, fontWeight: 600, color: C.text, marginTop: 12, letterSpacing: "-0.01em" }}>CNPq — Processo nº 460014/2025-0</div>
          </div>
        </Wipe>
      </div>
      <div style={{ position: "absolute", left: 140, top: 720 }}>
        <LogoPlate start={70} width={1640} height={230} scale={1.45} />
      </div>
      <div style={{ position: "absolute", right: 150, top: 1000, fontFamily: F.mono, fontSize: 18, letterSpacing: 4, color: C.dim, opacity: prog(f, 100, 120) }}>2026</div>
    </AbsoluteFill>
  );
};
