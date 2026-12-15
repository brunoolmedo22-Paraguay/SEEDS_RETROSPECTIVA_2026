import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, easeOut, prog, spr } from "../anim";
import { Field } from "../components/Field";
import { Kinetic, Wipe } from "../components/Kinetic";
import { C, F } from "../theme";
import { ChapterHead } from "./EnergyMultimodel";

/**
 * Proposta — bloco 04 (ENCOM). Material real: slides da apresentação oficial (sem fotos/certificados).
 * Título PUBLICADO (matriz ABNT v5), não o do rascunho v3. Apresentação oral: Jorge Javier Gimenez Ledesma.
 */
export const FrameENCOM: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spr(f, fps, 6, 18, 1, 80);
  const b = spr(f, fps, 16, 18, 1, 80);
  const award = spr(f, fps, 50, 12, 0.8, 110);
  return (
    <AbsoluteFill>
      <Field glow={C.h2} glowX={30} glowY={55} glowOpacity={0.16} />
      <ChapterHead n="04" title="Produção científica" sub="ENCOM 2026 · PEMFC" start={0} color={C.h2} />
      {/* slides reais em perspectiva */}
      <div style={{ position: "absolute", left: 130, top: 250, perspective: 1600 }}>
        <Img src={staticFile("privado/encom_slide06.png")} style={{ width: 760, borderRadius: 10, boxShadow: "0 40px 90px rgba(0,0,0,0.6)", transform: `rotateY(${18 - a * 6}deg) translateX(${(1 - a) * -80}px)`, opacity: a * 0.55 }} />
        <Img src={staticFile("privado/encom_slide08.png")} style={{ position: "absolute", left: 120, top: 200, width: 780, borderRadius: 10, boxShadow: "0 50px 110px rgba(0,0,0,0.7)", transform: `rotateY(${14 - b * 6}deg) translateY(${(1 - b) * 60}px)`, opacity: b }} />
      </div>
      <div style={{ position: "absolute", left: 1090, top: 280, width: 700 }}>
        <Wipe start={20} dur={20}>
          <div style={{ fontFamily: F.mono, fontSize: 16, letterSpacing: 3, color: C.h2 }}>ARTIGO · AUTORIA PRINCIPAL</div>
        </Wipe>
        <Wipe start={28} dur={26}>
          <div style={{ fontFamily: F.text, fontSize: 34, lineHeight: 1.3, fontWeight: 600, color: C.text, marginTop: 14 }}>
            Desenvolvimento computacional e estimação de parâmetros de um modelo eletroquímico de célula a combustível PEM
          </div>
        </Wipe>
        <div style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 52 }}>
          <div style={{ background: "#fff", borderRadius: 18, padding: 14, transform: `scale(${0.8 + 0.2 * award})`, opacity: award }}>
            <Img src={staticFile("privado/encom_logo.png")} style={{ height: 110, display: "block" }} />
          </div>
          <div style={{ opacity: award }}>
            <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 64, color: C.text, lineHeight: 1 }}>
              <Kinetic text="2º melhor" start={52} stagger={2} />
            </div>
            <div style={{ fontFamily: F.display, fontWeight: 400, fontSize: 40, color: C.h2, marginTop: 8 }}>
              <Kinetic text="artigo · ENCOM 2026" start={62} stagger={1.2} />
            </div>
          </div>
        </div>
        <div style={{ fontFamily: F.mono, fontSize: 14, color: C.dim, marginTop: 40, letterSpacing: 0.8, opacity: prog(f, 80, 96) }}>
          Apresentação oral: Jorge Javier Gimenez Ledesma
        </div>
      </div>
      <div style={{ position: "absolute", left: 130, bottom: 60, fontFamily: F.mono, fontSize: 13, color: "rgba(124,138,156,0.85)", opacity: interpolate(f, [30, 50], [0, 1], clamp) }}>
        Slides da apresentação oficial do ENCOM 2026
      </div>
    </AbsoluteFill>
  );
};
