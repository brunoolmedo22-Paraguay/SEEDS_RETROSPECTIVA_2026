// Direção C — "Widgets": grade em blocos (bento) do iOS/iPadOS. Cantos amplos, números grandes,
// blocos de ênfase em azul-marinho profundo; Plus Jakarta Sans nos títulos.
import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DIR } from "../design/tokens";
import { Stage } from "../design/Stage";
import { Display, Overline, Body, Label } from "../design/Type";
import { LOGOS, fitLogo } from "../design/Logos";
import { EMWindow } from "../design/EMApp";
import { Paper } from "../design/Doc";
import { sp } from "../design/motion";
import { TXT } from "../content";

const t = DIR.C;
const G = 24;

/** Bloco (widget) com entrada por escala + desfoque, como widgets do iOS. */
const Tile: React.FC<{ x: number; y: number; w: number; h: number; d: number; bg?: string; children?: React.ReactNode; pad?: number; style?: React.CSSProperties }> = ({ x, y, w, h, d, bg = "#fff", children, pad = 44, style }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const k = sp(f, fps, d, "gentle");
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: t.radius.xl, background: bg, boxShadow: bg === "#fff" ? t.shadow.s : `0 10px 40px ${bg}55`, padding: pad, boxSizing: "border-box", overflow: "hidden",
      opacity: Math.min(1, k * 1.4), transform: `scale(${0.94 + 0.06 * k})`, filter: k < 1 ? `blur(${(1 - k) * 8}px)` : undefined, ...style }}>{children}</div>
  );
};

export const C_Capa: React.FC = () => {
  const L = { x: 120, y: 120 };
  return (
    <Stage t={t}>
      <Tile x={L.x} y={L.y} w={1040} h={520} d={0} pad={56}>
        <Overline t={t}>{TXT.time} · {TXT.projeto}</Overline>
        <Display t={t} size={92} style={{ marginTop: 26, letterSpacing: "-0.028em" }}>Retrospectiva de desenvolvimentos</Display>
        <Body t={t} size={23} style={{ position: "absolute", left: 56, right: 56, bottom: 52 }}>{TXT.tituloProjeto}</Body>
      </Tile>
      <Tile x={1184} y={120} w={616} h={248} d={4} bg={t.accent} pad={0}>
        <div style={{ position: "absolute", left: 48, bottom: 30, fontFamily: t.font.display, fontSize: 168, fontWeight: 780, letterSpacing: "-0.05em", color: "#fff", lineHeight: 1 }}>{TXT.ano}</div>
      </Tile>
      <Tile x={1184} y={392} w={616} h={248} d={8} pad={44}>
        <Label t={t} size={18} weight={600} color={t.ink3}>Integrante</Label>
        <div style={{ fontFamily: t.font.display, fontSize: 40, fontWeight: 760, letterSpacing: "-0.025em", color: t.ink, lineHeight: 1.12, marginTop: 12 }}>Bruno Manuel<br />Olmedo Chávez</div>
        <Body t={t} size={21} style={{ marginTop: 12 }}>{TXT.time}</Body>
      </Tile>
      <Tile x={120} y={664} w={520} h={296} d={12} pad={48}>
        <Label t={t} size={18} weight={600} color={t.ink3}>Apoio financeiro</Label>
        <div style={{ fontFamily: t.font.display, fontSize: 64, fontWeight: 800, letterSpacing: "-0.03em", color: t.ink, marginTop: 14, lineHeight: 1 }}>CNPq</div>
        <Body t={t} size={23} style={{ marginTop: 14, color: t.ink, fontWeight: 560 }}>{TXT.processo}</Body>
      </Tile>
      {LOGOS.map((l, i) => {
        const bw = (1136 - 2 * G) / 3, bh = (296 - G) / 2;
        const x = 664 + (i % 3) * (bw + G), y = 664 + Math.floor(i / 3) * (bh + G);
        const s = fitLogo(l, bw, bh, 0.72);
        return (
          <Tile key={l.id} x={x} y={y} w={bw} h={bh} d={16 + i * 2} pad={0} style={{ display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 30 }}>
            <Img src={staticFile(l.src)} style={{ width: s.w, height: s.h }} />
          </Tile>
        );
      })}
    </Stage>
  );
};

export const C_EM: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const w = sp(f, fps, 4, "smooth", 40);
  return (
    <Stage t={t}>
      <div style={{ position: "absolute", left: 120, top: 62, display: "flex", alignItems: "baseline", gap: 22, opacity: Math.min(1, w * 1.5) }}>
        <div style={{ fontFamily: t.font.display, fontSize: 46, fontWeight: 780, letterSpacing: "-0.035em", color: t.ink }}>Energy Multimodel</div>
        <Body t={t} size={23}>Bancadas individuais de modelagem</Body>
      </div>
      <div style={{ position: "absolute", left: 120, top: 150, opacity: Math.min(1, w * 1.5), transform: `translateY(${(1 - w) * 70}px) scale(${0.96 + 0.04 * w})`, transformOrigin: "50% 0" }}>
        <EMWindow t={t} bench="h2" w={1680} h={860} p={Math.min(1, Math.max(0, (f - 18) / 70))} big sidebarW={300} id="c-em" style={{ borderRadius: 40 }} />
      </div>
      <Label t={t} size={15} color={t.ink3} style={{ position: "absolute", right: 124, top: 82 }}>{TXT.notaEM}</Label>
    </Stage>
  );
};

export const C_TCC: React.FC = () => (
  <Stage t={t}>
    <Tile x={120} y={120} w={720} h={840} d={0} pad={0} bg="#E3E7EE" style={{ boxShadow: "none" }}>
      <div style={{ position: "absolute", left: 140, top: 80 }}><Paper src="img/divulgacao/tcc_capa.png" w={440} elev={1} /></div>
    </Tile>
    <Tile x={864} y={120} w={936} h={356} d={4} pad={52}>
      <Label t={t} size={19} weight={650} color={t.ink3}>Trabalho de Conclusão de Curso</Label>
      <Img src={staticFile("img/seeds/SEEDS_logo_transparente.png")} style={{ height: 96, marginTop: 22 }} />
      <Body t={t} size={23} style={{ marginTop: 20, maxWidth: 820 }}>Desenvolvimento e avaliação de um simulador modular expansível com gerenciamento energético hierárquico baseado em MILP–MPC</Body>
    </Tile>
    <Tile x={864} y={500} w={936} h={460} d={8} bg={t.accent} pad={56}>
      <div style={{ fontFamily: t.font.display, fontSize: 220, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.8, color: "#fff", marginTop: 20, fontVariantNumeric: "tabular-nums" }}>10,0</div>
      <div style={{ position: "absolute", left: 56, bottom: 50 }}>
        <div style={{ fontFamily: t.font.display, fontSize: 34, fontWeight: 760, color: "#fff", letterSpacing: "-0.02em" }}>Aprovado com nota máxima</div>
        <div style={{ fontFamily: t.font.text, fontSize: 22, color: "rgba(255,255,255,0.78)", marginTop: 6 }}>{TXT.tccCurso}</div>
      </div>
    </Tile>
  </Stage>
);
