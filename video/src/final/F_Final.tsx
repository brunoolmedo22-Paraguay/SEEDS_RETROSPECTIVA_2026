// Bloco 08: Resultados C1–C6 (C) e Síntese/Perspectivas (B). Encerramento usa A_Encerramento.
import React from "react";
import { Home, Ship, CheckCircle2, FlaskConical, Puzzle, Layers, Anchor } from "lucide-react";
import { RES, ResId } from "../design/tokens";
import { Stage } from "../design/Stage";
import { Overline, Label, Body, Title } from "../design/Type";
import { ResIcon } from "../design/Icons";
import { enter, prog } from "../design/motion";
import { TB, TC, M, useE, Widget, HeadC, RuleB, Fonte, fmtBR } from "./kit";
import C4 from "../data/c4.json";
import C5 from "../data/c5.json";
import C6 from "../data/c6.json";

/* ================================================================== 07 · Resultados C1–C6 (C) */
const Planta: React.FC<{ ids: ResId[]; ship?: boolean; size?: number; k?: number }> = ({ ids, ship, size = 50, k = 1 }) => {
  const gap = 22, n = ids.length + 1, w = n * size + (n - 1) * gap;
  const L = ship ? Ship : Home;
  return (
    <div style={{ position: "relative", width: w, height: size + 26 }}>
      <div style={{ position: "absolute", left: size / 2, top: size + 16, width: (w - size) * k, height: 3, borderRadius: 2, background: "#1A1D22" }} />
      {[...ids, "load" as ResId].map((id, i) => (
        <React.Fragment key={id + i}>
          <div style={{ position: "absolute", left: i * (size + gap) + size / 2 - 1, top: size, width: 2.5, height: 17, background: i === n - 1 ? "#1A1D22" : RES[id].cor }} />
          <div style={{ position: "absolute", left: i * (size + gap), top: 0, opacity: Math.min(1, k * 1.5) }}>
            {i === n - 1 ? (
              <div style={{ width: size, height: size, borderRadius: size * 0.28, background: "#E9ECF1", display: "flex", alignItems: "center", justifyContent: "center" }}><L size={size * 0.52} color="#1A1D22" strokeWidth={2} /></div>
            ) : <ResIcon id={id} size={size} variant="solid" />}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

const CasoHead: React.FC<{ c: string; t: string; s: string }> = ({ c, t, s }) => (
  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
    <div style={{ padding: "6px 12px", borderRadius: 10, background: TC.accent, color: "#fff", fontFamily: TC.font.display, fontSize: 19, fontWeight: 800, letterSpacing: "-0.01em" }}>{c}</div>
    <div style={{ minWidth: 0 }}>
      <div style={{ fontFamily: TC.font.display, fontSize: 26, fontWeight: 760, letterSpacing: "-0.02em", color: TC.ink, lineHeight: 1.12 }}>{t}</div>
      <Label t={TC} size={16.5} style={{ marginTop: 4 }}>{s}</Label>
    </div>
  </div>
);

/** Barras empilhadas compactas (dados reais) + linha de demanda. */
const MiniStack: React.FC<{ w: number; h: number; series: { c: string; v: (number | null)[] }[]; dem: number[]; max: number; reveal: number; id: string }> = ({ w, h, series, dem, max, reveal, id }) => {
  const n = dem.length, bw = w / n;
  const Y = (v: number) => h - (v / max) * h;
  return (
    <svg width={w} height={h} style={{ display: "block" }}>
      <defs><clipPath id={id}><rect x={0} y={0} width={w * reveal} height={h} /></clipPath></defs>
      <line x1={0} x2={w} y1={h} y2={h} stroke="#D5D9E0" />
      <g clipPath={`url(#${id})`}>
        {dem.map((_, i) => { let acc = 0; return <g key={i}>{series.map((s, j) => { const v = (s.v[i] as number) ?? 0; if (v <= 0.01) return null; const r = <rect key={j} x={i * bw + bw * 0.08} y={Y(acc + v)} width={bw * 0.84} height={Y(acc) - Y(acc + v)} fill={s.c} />; acc += v; return r; })}</g>; })}
        <path d={dem.map((v, i) => `${i ? "L" : "M"}${i * bw},${Y(v)} H${(i + 1) * bw}`).join(" ")} fill="none" stroke="#141518" strokeWidth={2.4} />
      </g>
    </svg>
  );
};

export const F15_Resultados: React.FC = () => {
  const { e, f } = useE();
  const W3 = (1680 - 48) / 3, Y1 = 214, H1 = 284, Y2 = Y1 + H1 + 24, H2 = 1002 - Y2 - 46;
  const rv = prog(f, 90, 230);
  const top: { c: string; t: string; s: string; ids: ResId[] }[] = [
    { c: "C1", t: "Rede", s: "atendimento integral pela rede", ids: ["grid"] },
    { c: "C2", t: "Rede + FV", s: "geração fotovoltaica conectada", ids: ["grid", "pv"] },
    { c: "C3", t: "Rede + bateria", s: "armazenamento com tarifa horária", ids: ["grid", "bat"] },
  ];
  const cw = W3 - 72, ch = 150;
  const dm6 = C6.demanda_MW as number[];
  const mn6 = Math.min(...dm6), mx6 = Math.max(...dm6);
  const p6 = dm6.map((v, i) => `${i ? "L" : "M"}${(i / 95) * cw},${ch - ((v - mn6 * 0.9) / (mx6 - mn6 * 0.9)) * ch}`).join(" ");
  return (
    <Stage t={TC}>
      <HeadC n="07" cap="Resultados" title="Uma plataforma, seis configurações" sub="da rede à embarcação isolada" />
      {top.map((c, i) => (
        <Widget key={c.c} x={M + i * (W3 + 24)} y={Y1} w={W3} h={H1} d={6 + i * 18} pad={34}>
          <CasoHead c={c.c} t={c.t} s={c.s} />
          <div style={{ position: "absolute", left: 34, bottom: 34 }}><Planta ids={c.ids} size={70} k={e(18 + i * 18)} /></div>
          <Label t={TC} size={14} color={TC.ink3} style={{ position: "absolute", right: 30, bottom: 34 }}>configuração</Label>
        </Widget>
      ))}
      {/* C4 — dados reais */}
      <Widget x={M} y={Y2} w={W3} h={H2} d={60} pad={34}>
        <CasoHead c="C4" t="Rede + FV + bateria" s="carga CT-046 · 96 × 15 min" />
        <div style={{ marginTop: 22 }}><Planta ids={["grid", "pv", "bat"]} size={44} k={e(68)} /></div>
        <div style={{ position: "absolute", left: 36, bottom: 56 }}>
          <MiniStack id="m4" w={cw} h={ch} reveal={rv} max={150} dem={C4.demanda_kW as number[]}
            series={[{ c: RES.grid.cor, v: C4.rede_importacao_kW }, { c: RES.pv.cor, v: C4.fv_kW }, { c: RES.bat.cor, v: C4.bat_descarga_kW }]} />
        </div>
        <Label t={TC} size={13.5} color={TC.ink3} style={{ position: "absolute", left: 36, bottom: 26 }}>despacho gravado da rodada · simulação offline</Label>
      </Widget>
      {/* C5 — dados reais */}
      <Widget x={M + W3 + 24} y={Y2} w={W3} h={H2} d={78} pad={34}>
        <CasoHead c="C5" t="Embarcação híbrida isolada" s="PEMFC + bateria + FV · missão de 120 min" />
        <div style={{ marginTop: 22 }}><Planta ids={["h2", "bat", "pv"]} ship size={44} k={e(86)} /></div>
        <div style={{ position: "absolute", left: 36, bottom: 56 }}>
          <MiniStack id="m5" w={cw} h={ch} reveal={rv} max={65} dem={C5.demanda_kW as number[]}
            series={[{ c: RES.h2.cor, v: C5.pemfc_kW }, { c: RES.bat.cor, v: C5.bat_descarga_kW }, { c: RES.pv.cor, v: C5.fv_kW }]} />
        </div>
        <Label t={TC} size={13.5} color={TC.ink3} style={{ position: "absolute", left: 36, bottom: 26 }}>embarcação hipotética · despacho gravado · sem rede</Label>
      </Widget>
      {/* C6 — entradas reais + números oficiais */}
      <Widget x={M + 2 * (W3 + 24)} y={Y2} w={W3} h={H2} d={96} pad={34}>
        <CasoHead c="C6" t="Curva de pato: mitigação parcial" s={`FV ${C6.fv_MWp} MWp · BESS ${fmtBR(C6.bess_MWh, 0)} MWh / ${C6.bess_MW} MW`} />
        <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 18 }}>
          <Planta ids={["grid", "pv", "bat"]} size={44} k={e(104)} />
          <div style={{ marginLeft: "auto", textAlign: "right" }}>
            <div style={{ fontFamily: TC.font.display, fontSize: 34, fontWeight: 800, color: TC.accent, letterSpacing: "-0.03em", lineHeight: 1 }}>−{fmtBR(C6.economia_pct)} %</div>
            <Label t={TC} size={13.5} color={TC.ink2}>custo com BESS · tarifa sintética</Label>
          </div>
        </div>
        <div style={{ position: "absolute", left: 36, bottom: 56 }}>
          <svg width={cw} height={ch}>
            <defs><clipPath id="m6"><rect x={0} y={0} width={cw * rv} height={ch} /></clipPath></defs>
            <line x1={0} x2={cw} y1={ch} y2={ch} stroke="#D5D9E0" />
            <path d={p6} fill="none" stroke={RES.load.cor} strokeWidth={2.6} clipPath="url(#m6)" />
          </svg>
        </div>
        <Label t={TC} size={13.5} color={TC.ink3} style={{ position: "absolute", left: 36, bottom: 26 }}>demanda de entrada (SIN ÷ 100) · simulação offline</Label>
      </Widget>
      <Fonte t={TC} style={{ bottom: 22 }}>C4 e C5: rodadas gravadas no SEEDS · C6: rodadas oficiais C6-A/C6-B · simulações, não operação física</Fonte>
    </Stage>
  );
};

/* ================================================================== 07 · Síntese e perspectivas (B) */
export const F16_Perspectivas: React.FC = () => {
  const { e } = useE();
  const entregas = ["Modelos de recursos energéticos", "Produção científica · ENCOM e CIM", "PEMFC ModelLab", "EMS hierárquico MILP–MPC", "SEEDS"];
  const persp = [
    { i: FlaskConical, t: "Validação experimental do ModelLab", s: "com curvas de bancada" },
    { i: Puzzle, t: "Integração das metaheurísticas", s: "métodos desenvolvidos por Marília" },
    { i: Layers, t: "Expansão da plataforma", s: "novos recursos e estudos" },
    { i: Anchor, t: "Dados operacionais reais da embarcação", s: "avaliação futura" },
  ];
  return (
    <Stage t={TB}>
      <Overline t={TB} color={TB.accent} style={{ position: "absolute", left: M, top: 100, ...enter(e(0)) }}>07 · Síntese e perspectivas</Overline>
      <RuleB x={M} y={236} h={260} />
      <div style={{ position: "absolute", left: M + 48, top: 226, width: 480 }}>
        <Title t={TB} size={64} weight={780} style={{ lineHeight: 1.04, ...enter(e(4), 24, 10) }}>Entregas e próximos passos</Title>
        <Body t={TB} size={24} style={{ marginTop: 26, ...enter(e(9)) }}>Maturidade computacional consolidada; validação física como próxima fronteira.</Body>
      </div>
      <div style={{ position: "absolute", left: 720, top: 226, width: 480 }}>
        <Label t={TB} size={16} weight={700} color={TB.ink3} style={{ letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 14, ...enter(e(8)) }}>Entregas</Label>
        {entregas.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 18, padding: "30px 0", borderTop: `1.5px solid ${TB.hair}`, ...enter(e(14 + i * 8), 14, 6) }}>
            <CheckCircle2 size={30} color={TB.accent} strokeWidth={2.2} />
            <div style={{ fontFamily: TB.font.display, fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", color: TB.ink, whiteSpace: "nowrap" }}>{s}</div>
          </div>
        ))}
        <div style={{ borderTop: `1.5px solid ${TB.hair}` }} />
      </div>
      <div style={{ position: "absolute", left: 1270, top: 226, width: 530 }}>
        <Label t={TB} size={16} weight={700} color={TB.ink3} style={{ letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 14, ...enter(e(20)) }}>Perspectivas</Label>
        {persp.map((p, i) => (
          <div key={p.t} style={{ display: "flex", alignItems: "center", gap: 18, padding: "26px 24px", marginBottom: 18, borderRadius: 18, border: "2px dashed #CFCAC0", ...enter(e(70 + i * 12), 14, 6) }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "#F0EEE8", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><p.i size={26} color={TB.ink2} strokeWidth={2} /></div>
            <div>
              <div style={{ fontFamily: TB.font.display, fontSize: 24, fontWeight: 700, letterSpacing: "-0.015em", color: TB.ink, lineHeight: 1.2 }}>{p.t}</div>
              <Label t={TB} size={16} color={TB.ink3} style={{ marginTop: 3 }}>{p.s}</Label>
            </div>
          </div>
        ))}
      </div>
      <Fonte t={TB} right style={{ bottom: 60 }}>Perspectivas indicam trabalhos futuros, não resultados concluídos</Fonte>
    </Stage>
  );
};
