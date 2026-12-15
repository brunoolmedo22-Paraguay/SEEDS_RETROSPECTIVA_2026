// Direção A — "Luz": palco de keynote. Composições centradas, luz difusa, janela flutuante, vidro só na camada funcional.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DIR } from "../design/tokens";
import { Stage } from "../design/Stage";
import { Display, Overline, Body, Label } from "../design/Type";
import { Glass } from "../design/Surface";
import { LogoRow } from "../design/Logos";
import { EMWindow } from "../design/EMApp";
import { Paper } from "../design/Doc";
import { enter, sp } from "../design/motion";
import { TXT } from "../content";

const t = DIR.A;

export const A_Capa: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const e = (d: number) => sp(f, fps, d);
  return (
    <Stage t={t}>
      <AbsoluteFill style={{ alignItems: "center", textAlign: "center" }}>
        <Overline t={t} style={{ marginTop: 196, ...enter(e(0)) }}>{TXT.time} · {TXT.projeto}</Overline>
        <Display t={t} size={108} style={{ marginTop: 30, ...enter(e(6), 30, 14) }}>Retrospectiva de</Display>
        <Display t={t} size={108} style={enter(e(12), 30, 14)}>desenvolvimentos <span style={{ color: "#86868B" }}>{TXT.ano}</span></Display>
        <Body t={t} size={25} style={{ marginTop: 38, maxWidth: 1180, ...enter(e(20)) }}>{TXT.tituloProjeto}</Body>
        <div style={{ marginTop: 40, display: "flex", gap: 14, alignItems: "center", ...enter(e(28)) }}>
          <div style={{ fontSize: 28, fontWeight: 620, color: t.ink, letterSpacing: "-0.02em" }}>{TXT.nome}</div>
          <div style={{ width: 5, height: 5, borderRadius: 3, background: t.ink3, margin: "0 8px" }} />
          <div style={{ fontSize: 28, fontWeight: 450, color: t.ink2, letterSpacing: "-0.015em" }}>{TXT.cnpq}</div>
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, display: "flex", justifyContent: "center", ...enter(e(34), 20, 8) }}>
        <Glass t={t} r={40} thick style={{ padding: "16px 26px" }}>
          <LogoRow t={t} variant="bare" bw={262} bh={160} gap={6} fill={0.74} reveal={[0, 1, 2, 3, 4, 5].map((i) => e(36 + i * 3))} />
        </Glass>
      </div>
    </Stage>
  );
};

export const A_EM: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const w = sp(f, fps, 8, "smooth", 40);
  return (
    <Stage t={t}>
      <AbsoluteFill style={{ alignItems: "center", textAlign: "center" }}>
        <Display t={t} size={64} style={{ marginTop: 70, ...enter(sp(f, fps, 0)) }}>Energy Multimodel</Display>
        <Body t={t} size={26} style={{ marginTop: 10, ...enter(sp(f, fps, 4)) }}>Cinco bancadas de modelagem em um único aplicativo.</Body>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: (1920 - 1600) / 2, top: 236, transform: `translateY(${(1 - w) * 120}px) scale(${0.94 + 0.06 * w})`, transformOrigin: "50% 0%", opacity: Math.min(1, w * 1.6) }}>
        <EMWindow t={t} bench="solar" w={1600} h={790} p={Math.min(1, Math.max(0, (f - 24) / 70))} id="a-em" />
      </div>
      <Label t={t} size={15} color={t.ink3} style={{ position: "absolute", right: 160, bottom: 22 }}>{TXT.notaEM}</Label>
    </Stage>
  );
};

export const A_TCC: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const e = (d: number) => sp(f, fps, d);
  const c = sp(f, fps, 0, "smooth", 40);
  return (
    <Stage t={t} tone="warm">
      <div style={{ position: "absolute", left: 250, top: 190, transform: `translateY(${(1 - c) * 60}px) rotate(${-2.5 * c}deg)`, opacity: Math.min(1, c * 1.5) }}>
        <Paper src="img/divulgacao/tcc_capa.png" w={480} elev={1.2} />
      </div>
      <div style={{ position: "absolute", left: 930, top: 186, width: 820 }}>
        <Overline t={t} style={enter(e(8))}>Trabalho de Conclusão de Curso</Overline>
        <Img src={staticFile("img/seeds/SEEDS_logo_transparente.png")} style={{ height: 104, marginTop: 30, ...enter(e(12)) }} />
        <Body t={t} size={26} style={{ marginTop: 22, maxWidth: 760, ...enter(e(16)) }}>Desenvolvimento e avaliação de um simulador modular expansível com gerenciamento energético hierárquico baseado em MILP–MPC</Body>
        <div style={{ marginTop: 40, display: "flex", alignItems: "flex-end", gap: 34, ...enter(e(24), 40, 16) }}>
          <div style={{ fontFamily: t.font.display, fontSize: 250, fontWeight: 680, letterSpacing: "-0.055em", lineHeight: 0.82, color: t.ink, fontVariantNumeric: "tabular-nums", fontVariationSettings: '"opsz" 32' }}>10,0</div>
        </div>
        <div style={{ marginTop: 64, ...enter(e(32)) }}>
          <div style={{ fontSize: 34, fontWeight: 640, color: t.ink, letterSpacing: "-0.02em" }}>Aprovado com nota máxima</div>
          <Body t={t} size={24} style={{ marginTop: 6 }}>{TXT.tccCurso}</Body>
        </div>
      </div>
    </Stage>
  );
};
