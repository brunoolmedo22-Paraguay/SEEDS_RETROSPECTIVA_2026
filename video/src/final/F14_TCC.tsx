// Bloco 07 (fim do SEEDS) — TCC (B). Mesma composição aprovada de B_TCC; no filme a nota entra
// como um contador mecânico (odômetro) que termina exatamente em "10,0".
import React from "react";
import { Img, staticFile, interpolate } from "remotion";
import { Stage } from "../design/Stage";
import { Overline, Body, Label, Hair } from "../design/Type";
import { Paper } from "../design/Doc";
import { enter, prog, sp, easeOutQuint } from "../design/motion";
import { TXT } from "../content";
import { TB, M, useE } from "./kit";

const t = TB;
const FS = 260, LH = 240; // a caixa original tem 0,8 × 260 = 208 px; a coluna usa 240 px com margens negativas

/** Uma coluna de dígitos que rola de 0 até `alvo` (dando `voltas` voltas completas antes). */
const Coluna: React.FC<{ alvo: number; voltas: number; p: number; p0: number }> = ({ alvo, voltas, p, p0 }) => {
  const total = voltas * 10 + alvo;
  const pos = total * p; // posição contínua na fita
  const v = total * (p - p0); // dígitos por frame (desfoque de movimento)
  const digs = Array.from({ length: total + 1 }, (_, i) => i % 10);
  return (
    <div style={{ height: LH, overflow: "hidden" }}>
      <div style={{ transform: `translateY(${-pos * LH}px)`, filter: v > 0.5 ? `blur(${Math.min(5, v * 0.25)}px)` : undefined }}>
        {digs.map((d, i) => <div key={i} style={{ height: LH, lineHeight: `${LH}px` }}>{d}</div>)}
      </div>
    </div>
  );
};

export const F14_TCC: React.FC<{ film?: boolean }> = ({ film }) => {
  const { e, f, fps } = useE();
  const c = sp(f, fps, 0, "smooth", 40);
  // odômetro: aparece em 34 e assenta em 104 (no still, já assentado)
  const pf = (d: number, fr: number) => interpolate(fr, [34 + d, 104 + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutQuint });
  const col = (alvo: number, voltas: number, d: number) => <Coluna alvo={alvo} voltas={voltas} p={pf(d, f)} p0={pf(d, f - 1)} />;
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
        <div style={{ fontFamily: t.font.display, fontSize: FS, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: `${LH}px`, height: LH, color: t.accent, marginTop: 48 - (LH - 0.8 * FS) / 2, marginBottom: -(LH - 0.8 * FS) / 2, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", display: film ? "flex" : "block", ...enter(film ? e(30) : e(22), 40, 14) }}>
          {film ? (<>
            {col(1, 1, 0)}{col(0, 2, 6)}<div>,</div>{col(0, 3, 12)}
          </>) : "10,0"}
        </div>
        <div style={{ marginTop: 66, ...enter(film ? e(112) : e(30)) }}>
          <div style={{ fontFamily: t.font.display, fontSize: 36, fontWeight: 760, color: t.ink, letterSpacing: "-0.02em" }}>Aprovado com nota máxima</div>
          <Body t={t} size={23} style={{ marginTop: 6 }}>{TXT.tccCurso}</Body>
        </div>
      </div>
    </Stage>
  );
};
