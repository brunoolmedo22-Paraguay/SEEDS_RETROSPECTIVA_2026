// Bloco 08: Resultados C1–C6 (C) e Síntese/Perspectivas (B). Encerramento usa A_Encerramento.
import React from "react";
import { Home, Ship, CheckCircle2, FlaskConical, Puzzle, Layers, Anchor, AppWindow, Cpu } from "lucide-react";
import { Img, staticFile } from "remotion";
import { RES, ResId } from "../design/tokens";
import { Stage } from "../design/Stage";
import { Overline, Label, Body, Title } from "../design/Type";
import { ResIcon, Tile } from "../design/Icons";
import { enter, prog, sp, mix } from "../design/motion";
import { Words, place } from "./motion2";
import { TB, TC, M, useE, Widget, HeadC, RuleB, Fonte, fmtBR } from "./kit";
import C4 from "../data/c4.json";
import C5 from "../data/c5.json";
import C6 from "../data/c6.json";
import C6I from "../data/c6_importacao.json";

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
  // C6: importação no PCC sem BESS (C6-A) → com BESS (C6-B); séries gravadas, degrau por intervalo, sem alisamento
  const iA = C6I.importacao_sem_bess_MW, iB = C6I.importacao_com_bess_MW;
  const tar = C6.tarifa_R_kWh as number[], tmax = Math.max(...tar);
  const ponta = tar.map((v, i) => (v === tmax ? i : -1)).filter((i) => i >= 0);
  const p0 = ponta[0], p1 = ponta[ponta.length - 1] + 1;
  const ymax = Math.max(...iA) * 1.03, ymin = Math.min(...iB) * 0.9;
  const sx6 = (i: number) => (i / 96) * cw, sy6 = (v: number) => ch - ((v - ymin) / (ymax - ymin)) * ch;
  const mq = prog(f, 246, 300);
  const iM = iA.map((a, i) => a + (iB[i] - a) * Math.min(1, Math.max(0, mq * 1.6 - ((i - p0) / Math.max(1, p1 - p0)) * 0.6)));
  const steps = (v: number[]) => v.reduce((d, y, i) => d + (i ? `V${sy6(y).toFixed(1)}` : `M0,${sy6(y).toFixed(1)}`) + `H${sx6(i + 1).toFixed(1)}`, "");
  const band = prog(f, 226, 246);
  return (
    <Stage t={TC}>
      <HeadC n="07" cap="Resultados" title="Uma plataforma, seis configurações" sub="da rede à embarcação isolada" />
      {top.map((c, i) => (
        <Widget key={c.c} x={M + i * (W3 + 24)} y={Y1} w={W3} h={H1} d={6 + i * 18} pad={34}>
          <CasoHead c={c.c} t={c.t} s={c.s} />
          <div style={{ position: "absolute", left: 34, bottom: 34 }}><Planta ids={c.ids} size={70} k={e(18 + i * 18)} /></div>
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
      </Widget>
      {/* C5 — dados reais */}
      <Widget x={M + W3 + 24} y={Y2} w={W3} h={H2} d={78} pad={34}>
        <CasoHead c="C5" t="Embarcação híbrida isolada" s="PEMFC + bateria + FV · missão de 120 min" />
        <div style={{ marginTop: 22 }}><Planta ids={["h2", "bat", "pv"]} ship size={44} k={e(86)} /></div>
        <div style={{ position: "absolute", left: 36, bottom: 56 }}>
          <MiniStack id="m5" w={cw} h={ch} reveal={rv} max={65} dem={C5.demanda_kW as number[]}
            series={[{ c: RES.h2.cor, v: C5.pemfc_kW }, { c: RES.bat.cor, v: C5.bat_descarga_kW }, { c: RES.pv.cor, v: C5.fv_kW }]} />
        </div>
      </Widget>
      {/* C6 — entradas reais + números oficiais */}
      <Widget x={M + 2 * (W3 + 24)} y={Y2} w={W3} h={H2} d={96} pad={34}>
        <CasoHead c="C6" t="Curva de pato: mitigação parcial" s={`FV ${C6.fv_MWp} MWp · BESS ${fmtBR(C6.bess_MWh, 0)} MWh / ${C6.bess_MW} MW`} />
        <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 18 }}>
          <Planta ids={["grid", "pv", "bat"]} size={44} k={e(104)} />
          <div style={{ marginLeft: "auto", textAlign: "right" }}>
            <div style={{ fontFamily: TC.font.display, fontSize: 34, fontWeight: 800, color: TC.accent, letterSpacing: "-0.03em", lineHeight: 1 }}>−{fmtBR(C6.economia_pct)} %</div>
            <Label t={TC} size={13.5} color={TC.ink2}>custo com BESS</Label>
          </div>
        </div>
        <div style={{ position: "absolute", left: 36, bottom: 56 }}>
          <svg width={cw} height={ch}>
            <defs><clipPath id="m6"><rect x={0} y={0} width={cw * rv} height={ch} /></clipPath></defs>
            <rect x={sx6(p0)} y={0} width={sx6(p1) - sx6(p0)} height={ch} fill="#0FA6C8" opacity={0.1 * band} />
            <line x1={0} x2={cw} y1={ch} y2={ch} stroke="#D5D9E0" />
            {mq > 0 && <path d={`${steps(iA)}V${sy6(iM[95])}` + iM.map((y, i) => [95 - i, iM[95 - i]] as const).reduce((d, [k, y]) => d + `V${sy6(y).toFixed(1)}H${sx6(k).toFixed(1)}`, "") + "Z"} fill={RES.bat.cor} opacity={0.35} />}
            {mq > 0 && <path d={steps(iA)} fill="none" stroke={RES.grid.cor} strokeWidth={1.6} strokeDasharray="4 4" opacity={0.55} />}
            <path d={steps(iM)} fill="none" stroke={RES.grid.cor} strokeWidth={2.8} strokeLinejoin="round" clipPath="url(#m6)" />
          </svg>
        </div>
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

/* ================================================================== 08 · Resumo — cumprimos a meta e fomos além */
const RESUMO: { k: string; t: string; img?: string; icon?: React.ReactNode; destaque?: boolean; nota?: boolean }[] = [
  { k: "ENCOM 2026", t: "2º melhor artigo", img: "img/divulgacao/encom_logo.png" },
  { k: "CIM 2026", t: "1º lugar", img: "img/divulgacao/cim26_emblema.png" },
  { k: "PEMFC ModelLab", t: "células e bancadas", icon: <ResIcon id="h2" size={64} variant="solid" /> },
  { k: "Energy Multimodel", t: "a primeira plataforma", icon: <Tile icon={AppWindow} size={64} color="#fff" bg={TC.accent} /> },
  { k: "EMS hierárquico", t: "otimizador MILP–MPC", icon: <Tile icon={Cpu} size={64} color="#fff" bg="#1F2A44" /> },
  { k: "SEEDS", t: "simulador modular", img: "img/seeds/emblema.png" },
  { k: "TCC", t: "nota máxima", nota: true, destaque: true },
];
export const F16_Resumo: React.FC = () => {
  const { e, f, fps } = useE();
  const tp = sp(f, fps, 104, "smooth", 44); // título sobe
  const hk = e(132, "smooth"), hp = sp(f, fps, 236, "smooth", 44); // cartão principal: destaque → lugar
  const slot = { x: M, y: 236, w: 1680, h: 300 };
  const ids: ResId[] = ["pv", "wind", "bat", "h2", "grid", "therm"];
  const CW = (1680 - 6 * 20) / 7;
  return (
    <Stage t={TC}>
      {/* título: centro → topo */}
      <div style={{ position: "absolute", left: 0, right: 0, top: mix(400, 70, tp), textAlign: "center", fontFamily: TC.font.display, fontSize: mix(104, 58, tp), fontWeight: 790, letterSpacing: "-0.045em", lineHeight: 1.06, color: TC.ink }}>
        <Words text="Cumprimos a meta" d={6} st={3} />
        {tp > 0.5 ? " " : <br />}
        <Words text="e fomos *além!*" d={18} st={3} />
      </div>
      {/* cartão principal */}
      <div style={{ ...place(hp, slot, { cx: 960, cy: 600, s: 1.04 }), opacity: Math.min(1, hk * 1.4), filter: hk < 1 ? `blur(${(1 - hk) * 10}px)` : undefined }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 40, background: TC.accent, boxShadow: `0 30px 80px ${TC.accent}45`, padding: "44px 56px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 56, transform: `translateY(${(1 - hk) * 40}px)` }}>
          <div style={{ flex: 1 }}>
            <Label t={TC} size={17} weight={700} color="rgba(255,255,255,0.7)" style={{ letterSpacing: "0.12em", textTransform: "uppercase" }}>A meta</Label>
            <div style={{ fontFamily: TC.font.display, fontSize: 46, fontWeight: 760, letterSpacing: "-0.03em", lineHeight: 1.14, color: "#fff", marginTop: 12 }}>
              <Words text="Modelos implementados e *conversando entre si*, permitindo a simulação de sistemas elétricos configuráveis." d={142} st={1.8} hl="#FFD27A" />
            </div>
          </div>
          <Rede ids={ids} d={170} />
        </div>
      </div>
      {/* entregas */}
      <Label t={TC} size={17} weight={700} color={TC.ink3} style={{ position: "absolute", left: M + 4, top: 568, letterSpacing: "0.12em", textTransform: "uppercase", ...enter(e(270)) }}>Entregas</Label>
      {RESUMO.map((r, i) => {
        const x = M + i * (CW + 20);
        return (
          <Widget key={r.k} x={x} y={604} w={CW} h={330} d={276 + i * 7} pad={26} bg={r.destaque ? TC.accent : "#fff"} style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ height: 110, display: "flex", alignItems: "center" }}>
              {r.img && <Img src={staticFile(r.img)} style={{ maxHeight: 92, maxWidth: CW - 52, objectFit: "contain" }} />}
              {r.icon}
              {r.nota && <div style={{ fontFamily: TC.font.display, fontSize: 84, fontWeight: 820, letterSpacing: "-0.05em", color: "#fff", lineHeight: 1 }}>10,0</div>}
            </div>
            <div style={{ marginTop: "auto" }}>
              <Label t={TC} size={15} weight={700} color={r.destaque ? "rgba(255,255,255,0.72)" : TC.ink3} style={{ letterSpacing: "0.06em", textTransform: "uppercase" }}>{r.k}</Label>
              <div style={{ fontFamily: TC.font.display, fontSize: 27, fontWeight: 770, letterSpacing: "-0.025em", lineHeight: 1.12, color: r.destaque ? "#fff" : TC.ink, marginTop: 6 }}>{r.t}</div>
            </div>
          </Widget>
        );
      })}
    </Stage>
  );
};

/** Recursos ligados entre si (as fontes "conversam"): ícones em anel com conexões animadas. */
const Rede: React.FC<{ ids: ResId[]; d: number }> = ({ ids, d }) => {
  const { e, f } = useE();
  const R = 92, C = 120, n = ids.length;
  const pos = ids.map((_, i) => [C + R * Math.cos((i / n) * 2 * Math.PI - Math.PI / 2), C + R * Math.sin((i / n) * 2 * Math.PI - Math.PI / 2)]);
  const lk = prog(f, d + 10, d + 50);
  return (
    <div style={{ position: "relative", width: C * 2, height: C * 2, flexShrink: 0 }}>
      <svg width={C * 2} height={C * 2} style={{ position: "absolute", inset: 0 }}>
        {pos.map((a, i) => pos.slice(i + 1).map((b, j) => (
          <line key={`${i}-${j}`} x1={a[0]} y1={a[1]} x2={a[0] + (b[0] - a[0]) * lk} y2={a[1] + (b[1] - a[1]) * lk} stroke="rgba(255,255,255,0.35)" strokeWidth={1.6} strokeDasharray="2 6" strokeDashoffset={-f * 0.6} />
        )))}
        <circle cx={C} cy={C} r={22 * lk} fill="rgba(255,255,255,0.18)" />
      </svg>
      {ids.map((id, i) => {
        const k = e(d + i * 4, "gentle");
        return <div key={id} style={{ position: "absolute", left: pos[i][0] - 27, top: pos[i][1] - 27, opacity: Math.min(1, k * 1.4), transform: `scale(${0.6 + 0.4 * k})` }}><ResIcon id={id} size={54} variant="solid" /></div>;
      })}
    </div>
  );
};
