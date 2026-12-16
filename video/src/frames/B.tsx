// Direção B — "Editorial": papel quente, grade rígida (margens de 120 px), alinhamento à esquerda,
// filete vertical como assinatura, Manrope nos títulos. A mais próxima das referências aprovadas.
import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DIR } from "../design/tokens";
import { Stage } from "../design/Stage";
import { Display, Overline, Body, Label, Hair, Title } from "../design/Type";
import { LogoRow } from "../design/Logos";
import { EMWindow } from "../design/EMApp";
import { Paper } from "../design/Doc";
import { enter, sp, prog } from "../design/motion";
import { TXT, CAPITULOS } from "../content";

const t = DIR.B;
const M = 120;

/** Filete vertical de assinatura (cresce de cima para baixo). */
export const Rule: React.FC<{ x: number; y: number; h: number; p: number; color?: string; w?: number }> = ({ x, y, h, p, color = t.accent, w = 6 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h * p, background: color, borderRadius: w }} />
);

export const B_Capa: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const e = (d: number) => sp(f, fps, d);
  return (
    <Stage t={t}>
      <Overline t={t} style={{ position: "absolute", left: M, top: 104, ...enter(e(0)) }}>{TXT.time} — {TXT.projeto}</Overline>
      <Rule x={M} y={190} h={340} p={prog(f, 4, 34)} />
      <div style={{ position: "absolute", left: M + 50, top: 182 }}>
        <Display t={t} size={104} style={enter(e(6), 30, 12)}>Retrospectiva de</Display>
        <Display t={t} size={104} style={enter(e(10), 30, 12)}>desenvolvimentos</Display>
        <Display t={t} size={104} style={{ color: t.accent, ...enter(e(14), 30, 12) }}>{TXT.ano}</Display>
      </div>
      <div style={{ position: "absolute", left: M + 50, top: 590, width: 900 }}>
        <Body t={t} size={24} style={enter(e(20))}>{TXT.tituloProjeto}</Body>
        <div style={{ marginTop: 40, ...enter(e(26)) }}>
          <div style={{ fontFamily: t.font.display, fontSize: 32, fontWeight: 720, letterSpacing: "-0.02em", color: t.ink }}>{TXT.nome}</div>
          <Body t={t} size={22} style={{ marginTop: 6 }}>Apoio: <span style={{ color: t.ink, fontWeight: 600 }}>{TXT.cnpq}</span></Body>
        </div>
      </div>
      <div style={{ position: "absolute", left: 1250, top: 196, width: 550 }}>
        <Label t={t} size={16} weight={600} color={t.ink3} style={{ letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 18, ...enter(e(16)) }}>Nesta retrospectiva</Label>
        {CAPITULOS.map((c, i) => (
          <div key={c} style={enter(e(18 + i * 2.5), 14, 6)}>
            <Hair t={t} />
            <div style={{ display: "flex", alignItems: "baseline", gap: 22, padding: "15px 0" }}>
              <div style={{ fontFamily: t.font.display, fontSize: 20, fontWeight: 700, color: t.accent, fontVariantNumeric: "tabular-nums", width: 30 }}>{String(i + 1).padStart(2, "0")}</div>
              <div style={{ fontFamily: t.font.display, fontSize: 25, fontWeight: 600, color: t.ink, letterSpacing: "-0.015em" }}>{c}</div>
            </div>
          </div>
        ))}
        <Hair t={t} />
      </div>
      <Hair t={t} w={1920 - 2 * M} style={{ position: "absolute", left: M, top: 882, opacity: prog(f, 30, 50) }} />
      <LogoRow t={t} variant="bare" bw={280} bh={130} gap={0} fill={0.72} style={{ position: "absolute", left: M, top: 912 }} reveal={[0, 1, 2, 3, 4, 5].map((i) => e(34 + i * 3))} />
    </Stage>
  );
};

export const B_EM: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const e = (d: number) => sp(f, fps, d);
  const w = sp(f, fps, 6, "smooth", 40);
  return (
    <Stage t={t}>
      <Overline t={t} color={t.accent} style={{ position: "absolute", left: M, top: 104, ...enter(e(0)) }}>04 · Energy Multimodel</Overline>
      <Rule x={M} y={170} h={290} p={prog(f, 2, 30)} />
      <div style={{ position: "absolute", left: M + 44, top: 160, width: 440 }}>
        <Title t={t} size={60} style={enter(e(4), 26, 10)}>A primeira plataforma</Title>
        <Body t={t} size={25} style={{ marginTop: 22, ...enter(e(10)) }}>Uma bancada de modelagem para cada recurso energético, com parâmetros, simulação e resultados próprios.</Body>
        <Body t={t} size={21} style={{ marginTop: 26, color: t.ink3, ...enter(e(14)) }}>Simulação independente por recurso — ainda sem coordenação conjunta.</Body>
      </div>
      <Label t={t} size={15} color={t.ink3} style={{ position: "absolute", left: M, bottom: 120 }}>{TXT.notaEM}</Label>
      <div style={{ position: "absolute", left: 640, top: 120, opacity: Math.min(1, w * 1.6), transform: `translateX(${(1 - w) * 80}px)` }}>
        <EMWindow t={t} bench="termica" w={1160} h={840} p={Math.min(1, Math.max(0, (f - 20) / 70))} flat sidebarW={264} id="b-em" />
      </div>
    </Stage>
  );
};

export const B_TCC: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const e = (d: number) => sp(f, fps, d);
  const c = sp(f, fps, 0, "smooth", 40);
  return (
    <Stage t={t}>
      <Overline t={t} style={{ position: "absolute", left: M, top: 92, ...enter(e(0)) }}>06 / SEEDS · Reconhecimento acadêmico</Overline>
      <div style={{ position: "absolute", left: 210, top: 180, opacity: Math.min(1, c * 1.5), transform: `translateY(${(1 - c) * 40}px)` }}>
        <Paper src="img/divulgacao/tcc_capa.png" w={500} elev={0.9} />
      </div>
      <div style={{ position: "absolute", left: 860, top: 196, width: 900 }}>
        <Label t={t} size={19} weight={650} color={t.ink2} style={{ letterSpacing: "0.1em", textTransform: "uppercase", ...enter(e(6)) }}>Trabalho de Conclusão de Curso</Label>
        <Img src={staticFile("img/seeds/SEEDS_logo_transparente.png")} style={{ height: 96, marginTop: 26, ...enter(e(10)) }} />
        <Body t={t} size={24} style={{ marginTop: 22, maxWidth: 820, ...enter(e(14)) }}>Desenvolvimento e avaliação de um simulador modular expansível com gerenciamento energético hierárquico baseado em MILP–MPC</Body>
        <Hair t={t} w={820} style={{ marginTop: 36, opacity: prog(f, 16, 36) }} />
        <div style={{ fontFamily: t.font.display, fontSize: 260, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.8, color: t.accent, marginTop: 48, fontVariantNumeric: "tabular-nums", ...enter(e(22), 40, 14) }}>10,0</div>
        <div style={{ marginTop: 66, ...enter(e(30)) }}>
          <div style={{ fontFamily: t.font.display, fontSize: 36, fontWeight: 760, color: t.ink, letterSpacing: "-0.02em" }}>Aprovado com nota máxima</div>
          <Body t={t} size={23} style={{ marginTop: 6 }}>{TXT.tccCurso}</Body>
        </div>
      </div>
    </Stage>
  );
};
