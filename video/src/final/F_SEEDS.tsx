// Bloco 07 — SEEDS: abertura (A), configuração (C), Partitura com dados reais da rodada C4 (C),
// comparador · desempenho · relatórios (C). O TCC (B) usa B_TCC, já aprovado na direção editorial.
import React from "react";
import { AbsoluteFill, Img, staticFile, interpolate, Sequence } from "remotion";
import { ChevronRight, Plus, FileText, Download, Check } from "lucide-react";
import { RES, ResId } from "../design/tokens";
import { Stage } from "../design/Stage";
import { Overline, Label, Body } from "../design/Type";
import { Glass } from "../design/Surface";
import { ResIcon } from "../design/Icons";
import { Cursor } from "../design/Window";
import { enter, prog, sp, mix } from "../design/motion";
import { along, press as pressAt, countStr } from "./anim";
import { textW, Words } from "./motion2";
import { TXT } from "../content";
import { TA, TC, M, useE, HeadC, SeedsWindow, SeedsTabs, Selo, fmtBR } from "./kit";
import C4 from "../data/c4.json";

/* ================================================================== 06 · SEEDS — abertura (A) */
const FLUXO = ["Gestor", "Recursos", "Ensaio", "EMS MILP–MPC", "Partitura", "Resultados", "Comparador", "Relatórios"];

const F10Corpo: React.FC<{ logo?: boolean }> = ({ logo = true }) => {
  const { e } = useE();
  return (
    <>
      <AbsoluteFill style={{ alignItems: "center", textAlign: "center" }}>
        <Overline t={TA} style={{ marginTop: 170, ...enter(e(0)) }}>06 · Principal entrega</Overline>
        <div style={{ display: "flex", alignItems: "center", gap: 40, marginTop: 56, ...enter(e(4, "smooth"), 30, 16), visibility: logo ? "visible" : "hidden" }}>
          <Img src={staticFile("img/seeds/emblema.png")} style={{ height: 220 }} />
          <Img src={staticFile("img/seeds/palavra.png")} style={{ height: 112 }} />
        </div>
        <div style={{ fontFamily: TA.font.display, fontSize: 50, fontWeight: 620, letterSpacing: "-0.03em", color: TA.ink, marginTop: 52, ...enter(e(12), 24, 10) }}>{TXT.seedsNome}</div>
        <Body t={TA} size={27} style={{ marginTop: 12, ...enter(e(16)) }}>Simulador modular expansível com gerenciamento energético hierárquico</Body>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 110, display: "flex", justifyContent: "center", ...enter(e(24), 20, 8) }}>
        <Glass t={TA} r={999} thick style={{ padding: "14px 22px", display: "flex", alignItems: "center", gap: 6 }}>
          {FLUXO.map((s, i) => (
            <React.Fragment key={s}>
              <div style={{ padding: "10px 18px", borderRadius: 999, fontFamily: TA.font.text, fontSize: 19, fontWeight: 560, color: TA.ink, background: e(26 + i * 2.5) > 0.5 ? "#fff" : "transparent", boxShadow: e(26 + i * 2.5) > 0.5 ? TA.shadow.s : undefined, whiteSpace: "nowrap", opacity: Math.min(1, e(26 + i * 2.5) * 1.4) }}>{s}</div>
              {i < FLUXO.length - 1 && <ChevronRight size={18} color={TA.ink3} />}
            </React.Fragment>
          ))}
        </Glass>
      </div>
    </>
  );
};

/** No filme, a abertura do SEEDS começa pela frase-ponte; o logotipo aparece no fim da frase
 *  ("…foi desenvolvido o [SEEDS]") e depois cresce até o seu lugar no slide. */
const LOGO = { eh: 220, ew: 220 * (287 / 309), ph: 112, pw: 112 * (671 / 131), gap: 40 };
const LOGO_W = LOGO.ew + LOGO.gap + LOGO.pw, LOGO_YF = 170 + 20.6 + 56 + 110;
export const F10_SEEDS: React.FC<{ film?: boolean }> = ({ film }) => {
  const { e, f, fps } = useE();
  if (!film) return <Stage t={TA}><F10Corpo /></Stage>;
  const FS = 68, LH = FS * 1.14, OUT = 150, MV = 156, BODY = 168;
  const linhas = ["Para permitir que as fontes *conversem entre si*,", "integrando os modelos físicos e o otimizador,"];
  const l3 = "foi desenvolvido o";
  const tw = textW(l3, "Inter, sans-serif", FS, 700, -0.035);
  const s0 = 92 / LOGO.eh, gap = 26;
  const total = tw + gap + LOGO_W * s0, x3 = 960 - total / 2;
  const y3 = 540 + LH;
  const kL = e(52, "smooth");
  const mv = sp(f, fps, MV, "smooth", 48);
  const lx = mix(x3 + tw + gap + (LOGO_W * s0) / 2, 960, mv), ly = mix(y3, LOGO_YF, mv), ls = mix(s0, 1, mv);
  return (
    <Stage t={TA}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 540 - LH * 1.5, textAlign: "center" }}>
        {linhas.map((l, i) => (
          <div key={i} style={{ height: LH, fontFamily: TA.font.display, fontSize: FS, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1.14, color: i === 1 ? TA.ink2 : TA.ink }}>
            <Words text={l} d={6 + i * 18} st={2.2} out={OUT + i * 2} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: x3, top: y3 - LH / 2, whiteSpace: "nowrap", fontFamily: TA.font.display, fontSize: FS, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1.14, color: TA.ink }}>
        <Words text={l3} d={42} st={2.2} out={OUT + 4} />
      </div>
      <div style={{ position: "absolute", left: lx - LOGO_W / 2, top: ly - LOGO.eh / 2, width: LOGO_W, height: LOGO.eh, display: "flex", alignItems: "center", gap: LOGO.gap,
        transform: `scale(${ls * (0.7 + 0.3 * kL)})`, opacity: Math.min(1, kL * 1.4), filter: kL < 1 ? `blur(${(1 - kL) * 10}px)` : undefined, zIndex: 5 }}>
        <Img src={staticFile("img/seeds/emblema.png")} style={{ height: LOGO.eh }} />
        <Img src={staticFile("img/seeds/palavra.png")} style={{ height: LOGO.ph }} />
      </div>
      <Sequence from={BODY} layout="none"><F10Corpo logo={false} /></Sequence>
    </Stage>
  );
};

/* ================================================================== SEEDS — configuração (C) */
const maxDem = Math.max(...C4.demanda_kW);

const Equip: React.FC<{ id: ResId; nome: string; tipo: string; spec: string; sel?: boolean; k: number }> = ({ id, nome, tipo, spec, sel, k }) => (
  <div style={{ width: 300, padding: "14px 18px 14px 22px", borderRadius: 16, background: "#fff", border: sel ? "2.5px solid #111" : "1px solid rgba(0,0,0,0.1)", position: "relative", boxSizing: "border-box", boxShadow: "0 1px 2px rgba(0,0,0,0.05)", opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * 14}px)` }}>
    <div style={{ position: "absolute", left: 0, top: 14, bottom: 14, width: 5, borderRadius: 3, background: RES[id].cor }} />
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <ResIcon id={id} size={44} variant="tint" />
      <div>
        <div style={{ fontFamily: TC.font.text, fontSize: 19, fontWeight: 700, color: "#111" }}>{nome}</div>
        <div style={{ fontFamily: TC.font.text, fontSize: 15, color: "#5A5F68", marginTop: 2 }}>{tipo}</div>
      </div>
    </div>
    <div style={{ fontFamily: TC.font.text, fontSize: 16, fontWeight: 600, color: "#2A2E35", marginTop: 12 }}>{spec}</div>
  </div>
);

const Execucao: React.FC<{ k: number; q: number; done: boolean; f: number; fps: number }> = ({ k, q, done, f, fps }) => {
  const ok = done ? sp(f, fps, 290, "snappy") : 0;
  const stat = (l: string, v: string) => (
    <div style={{ flex: 1, padding: "14px 18px", borderRadius: 14, background: "#F5F5F3" }}>
      <Label t={TC} size={14} color="#5A5F68">{l}</Label>
      <div style={{ fontFamily: TC.font.display, fontSize: 34, fontWeight: 780, color: "#111", letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums", marginTop: 2, whiteSpace: "nowrap" }}>{v}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ top: 46, background: `rgba(236,236,233,${0.62 * k})`, backdropFilter: `blur(${6 * k}px)`, alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 720, padding: "28px 32px", borderRadius: 26, background: "#fff", boxShadow: TC.shadow.l, border: "1px solid rgba(0,0,0,0.07)", opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * 26}px) scale(${0.96 + 0.04 * k})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 26, height: 26, borderRadius: 13, background: done ? "#2E9E57" : "#1A1A1A", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${done ? 0.7 + 0.3 * ok : 1})` }}>
            {done ? <Check size={16} color="#fff" strokeWidth={3} /> : <div style={{ width: 9, height: 9, borderRadius: 2, background: "#fff", transform: `rotate(${f * 6}deg)` }} />}
          </div>
          <Label t={TC} size={14} weight={700} color="#5A5F68" style={{ letterSpacing: "0.12em" }}>{done ? "MISSÃO CONCLUÍDA" : "EXECUTANDO MISSÃO"}</Label>
        </div>
        <div style={{ fontFamily: TC.font.text, fontSize: 23, fontWeight: 750, color: "#111", marginTop: 10 }}>C4 — CT-046 · Solar + Bateria + Rede</div>
        <div style={{ height: 10, borderRadius: 5, background: "#ECECEA", marginTop: 20, overflow: "hidden" }}>
          <div style={{ width: `${q * 100}%`, height: "100%", borderRadius: 5, background: done ? "#2E9E57" : "#1A1A1A" }} />
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
          {stat("Janelas MPC", `${Math.round(96 * q)} / 96`)}
          {stat("Resoluções MILP", fmtBR(Math.round(1540 * q), 0))}
          {stat("Custo realizado", done ? `R$ ${fmtBR(C4.custo_acumulado_R[N - 1] as number)}` : "—")}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontFamily: TC.font.text, fontSize: 14, color: "#7E8592" }}>
          <span>HiGHS · horizonte 24 h · 96 × 15 min</span><span>execução acelerada no vídeo</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Filme: o cursor abre o catálogo, fecha-o e executa a missão (modal de execução com os totais reais da rodada C4). */
export type FilmProps = { film?: boolean; cont?: boolean };
const CUR: [number, number, number][] = [[52, 1530, 1010], [90, 1150, 560], [112, 1150, 560], [134, 1080, 698], [166, 1080, 698], [206, 1458, 856], [330, 1458, 856]];

export const F11_SEEDS_Config: React.FC<FilmProps> = ({ film, cont }) => {
  const { e, f, fps } = useE();
  const w = cont ? 1 : e(4, "smooth");
  const run = !!film && f >= 210, done = !!film && f >= 290;
  const q = film ? prog(f, 222, 286, (x) => x) : 0;
  const modal = film ? sp(f, fps, 212, "smooth") : 0;
  const pBtn = film ? pressAt(f, [92]) : 0, pRun = film ? pressAt(f, [208]) : 0;
  const etapas = [
    { n: "01", t: "Estado inicial", s: "Definido" },
    { n: "02", t: "Previsões", s: "Definidas" },
    { n: "03", t: "Motor e estratégia", s: "MILP–MPC hierárquico" },
    { n: "04", t: "Missão e execução", s: done ? "Concluída" : run ? "Em execução" : "Pronta" },
  ];
  const cat: { id: ResId; l: string }[] = [
    { id: "pv", l: "Solar fotovoltaica" }, { id: "wind", l: "Eólica" }, { id: "bat", l: "Bateria" },
    { id: "h2", l: "H₂ / PEMFC" }, { id: "load", l: "Demanda" }, { id: "grid", l: "Ponto de conexão (PCC)" },
  ];
  const pop = film ? sp(f, fps, 96, "snappy") - sp(f, fps, 170, "snappy") : e(34, "snappy");
  const hover = film ? (f >= 130 && f < 172 ? 1 : -1) : 1;
  const PX = 56, BUS = 246, SP = 336;
  return (
    <Stage t={TC}>
      <HeadC n="06" cap="SEEDS" title="Configurar a microrrede" sub="recursos do catálogo, cenário e condições iniciais" o={film ? 1 - prog(f, 300, 312) : 1} />
      <div style={{ position: "absolute", left: M, top: 214, opacity: Math.min(1, w * 1.5), transform: `translateY(${(1 - w) * 60}px)` }}>
        <SeedsWindow w={1680} h={800} rail={3} microrrede={C4.microrrede} sub="inventário rev. 2">
          <div style={{ position: "absolute", left: 40, right: 40, top: 26 }}>
            <Label t={TC} size={13} weight={700} color="#6B7079" style={{ letterSpacing: "0.12em" }}>FOLHA DE ENSAIO</Label>
            <div style={{ fontFamily: TC.font.text, fontSize: 25, fontWeight: 750, color: "#111", marginTop: 4 }}>C4 — CT-046 · Solar + Bateria + Rede · 02-10-2026</div>
            <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
              {etapas.map((s, i) => (
                <div key={s.n} style={{ flex: 1, display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 12, background: i === (run ? 3 : 0) ? "#1A1A1A" : "#E9E9E6", color: i === (run ? 3 : 0) ? "#fff" : "#111" }}>
                  <div style={{ fontFamily: TC.font.mono, fontSize: 13, opacity: 0.7 }}>{s.n}</div>
                  <div>
                    <div style={{ fontFamily: TC.font.text, fontSize: 16, fontWeight: 650 }}>{s.t}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: TC.font.text, fontSize: 13.5, opacity: 0.8, marginTop: 2 }}><div style={{ width: 7, height: 7, borderRadius: 4, background: "#2E9E57" }} />{s.s}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* planta: barramento equivalente */}
          <div style={{ position: "absolute", left: 40, top: 176, width: 1080, height: 410, borderRadius: 20, background: "#EDEDEA", border: "1px solid rgba(0,0,0,0.06)" }}>
            <div style={{ position: "absolute", left: 26, top: 20, fontFamily: TC.font.text, fontSize: 17, fontWeight: 700, color: "#111" }}>Planta · barramento equivalente</div>
            <svg width={1080} height={410} style={{ position: "absolute", inset: 0 }}>
              <line x1={PX} x2={1080 - PX} y1={BUS} y2={BUS} stroke="#111" strokeWidth={4} strokeDasharray={`${prog(f, 6, 30) * 1000} 1000`} />
              {[[PX + 150, 170, RES.pv.cor], [PX + 150 + SP, 170, RES.bat.cor]].map(([x, y, c], i) => <line key={i} x1={x as number} x2={x as number} y1={y as number} y2={BUS} stroke={c as string} strokeWidth={3} />)}
              {[[PX + 150, RES.load.cor], [PX + 150 + SP, RES.grid.cor]].map(([x, c], i) => <line key={i} x1={x as number} x2={x as number} y1={BUS} y2={BUS + 22} stroke={c as string} strokeWidth={3} />)}
              <text x={PX} y={BUS - 12} fontFamily={TC.font.text} fontSize={12.5} fontWeight={700} letterSpacing="0.14em" fill="#6B7079">BARRAMENTO EQUIVALENTE</text>
            </svg>
            <div style={{ position: "absolute", left: PX, top: 54 }}><Equip id="pv" nome="Usina FV" tipo="Solar fotovoltaica" spec="58 kWp" k={e(10)} /></div>
            <div style={{ position: "absolute", left: PX + SP, top: 54 }}><Equip id="bat" nome="Banco BESS" tipo="Bateria · equivalente" spec="200 kWh · 50 kW" sel k={e(13)} /></div>
            <div style={{ position: "absolute", left: PX, top: BUS + 22 }}><Equip id="load" nome="Demanda CT-046" tipo="Carga · 96 × 15 min" spec={`pico ${fmtBR(maxDem, 0)} kW`} k={e(16)} /></div>
            <div style={{ position: "absolute", left: PX + SP, top: BUS + 22 }}><Equip id="grid" nome="Ponto de conexão" tipo="Rede / PCC" spec="COPEL A4 · Horária Verde" k={e(19)} /></div>
            {/* botão + catálogo */}
            <div style={{ position: "absolute", right: 26, top: 16, display: "flex", alignItems: "center", gap: 10, padding: "11px 18px", borderRadius: 12, background: "#1A1A1A", color: "#fff", fontFamily: TC.font.text, fontSize: 16, fontWeight: 650, ...enter(e(24)), transform: `scale(${1 - pBtn * 0.04})` }}>
              <Plus size={18} color="#fff" strokeWidth={2.6} />ADICIONAR EQUIPAMENTO
            </div>
            <div style={{ position: "absolute", right: 26, top: 70, width: 290, padding: 8, borderRadius: 16, background: "#fff", boxShadow: TC.shadow.l, border: "1px solid rgba(0,0,0,0.08)", opacity: Math.max(0, Math.min(1, pop * 1.3)), transform: `translateY(${(1 - pop) * -10}px) scale(${0.97 + 0.03 * pop})`, transformOrigin: "100% 0" }}>
              <div style={{ padding: "6px 10px 8px", fontFamily: TC.font.text, fontSize: 13, fontWeight: 700, letterSpacing: "0.1em", color: "#6B7079" }}>CATÁLOGO</div>
              {cat.map((c, i) => (
                <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 10px", borderRadius: 10, background: i === hover ? "#F0F1F3" : "transparent" }}>
                  <ResIcon id={c.id} size={32} variant="tint" />
                  <div style={{ fontFamily: TC.font.text, fontSize: 16, fontWeight: 560, color: "#111" }}>{c.l}</div>
                </div>
              ))}
            </div>
            {!film && <Cursor x={870} y={160} scale={1} />}
          </div>
          {/* inspetor do cenário */}
          <div style={{ position: "absolute", left: 1150, right: 40, top: 176, height: 410, borderLeft: "3px solid #111", paddingLeft: 26, boxSizing: "border-box", ...enter(e(20)) }}>
            <Label t={TC} size={13} weight={700} color="#6B7079" style={{ letterSpacing: "0.12em" }}>CENÁRIO</Label>
            <div style={{ fontFamily: TC.font.text, fontSize: 24, fontWeight: 750, color: "#111", marginTop: 4 }}>Dia de ensaio · 02-10-2026</div>
            {[
              ["Horizonte", "24 h"], ["Malha temporal", "96 × 15 min"], ["Demanda", "curva CT-046"], ["Tarifa de importação", "A4 Horária Verde"],
              ["SOC inicial do banco", `${fmtBR(C4.soc[0] * 100, 0)} %`], ["Motor", "MILP–MPC hierárquico"],
            ].map(([a, b]) => (
              <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(0,0,0,0.08)", fontFamily: TC.font.text, fontSize: 17 }}>
                <span style={{ color: "#5A5F68" }}>{a}</span><span style={{ color: "#111", fontWeight: 650 }}>{b}</span>
              </div>
            ))}
            <div style={{ marginTop: 18, display: "inline-flex", padding: "11px 20px", borderRadius: 999, background: "#1A1A1A", color: "#fff", fontFamily: TC.font.text, fontSize: 16, fontWeight: 650, transform: `scale(${1 - pRun * 0.05})` }}>Executar missão</div>
          </div>
          <div style={{ position: "absolute", left: 40, right: 40, bottom: 24, display: "flex", gap: 26 }}>
            <Selo c="#2E9E57">Configuração física salva no inventário</Selo>
            <Selo c="#6B7079" hollow>O usuário configura recursos do catálogo; não cria novos modelos matemáticos</Selo>
          </div>
          {film && modal > 0.001 && <Execucao k={modal} q={q} done={done} f={f} fps={fps} />}
        </SeedsWindow>
      </div>
      {film && (() => {
        const [x, y] = along(f, CUR);
        const o = interpolate(f, [52, 64, 214, 228], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return <div style={{ opacity: o }}><Cursor x={x - 2} y={y - 2} press={Math.max(pBtn, pRun)} /></div>;
      })()}
    </Stage>
  );
};

/* ================================================================== SEEDS — Partitura (C, dados reais C4) */
const N = C4.n;
const hhmm = (i: number) => C4.t_local[i].slice(11, 16);
const IK = 72; // intervalo destacado no inspetor (18:00–18:15)

const Partitura: React.FC<{ w: number; reveal: number }> = ({ w, reveal }) => {
  const L = 58, R = 10, pw = w - L - R, bw = pw / N;
  const X = (i: number) => L + i * bw;
  const lanes = { dec: 18, at: 162, soc: 48, tar: 34, cus: 46 };
  const gap = 24;
  let y = 0;
  const y0 = { dec: (y += 20), at: (y += lanes.dec + gap), soc: (y += lanes.at + gap), tar: (y += lanes.soc + gap), cus: (y += lanes.tar + gap) };
  const H = y + lanes.cus + 28;
  // atendimento: -60 … 140 kW
  const aMin = -60, aMax = 150;
  const ay = (v: number) => y0.at + (1 - (v - aMin) / (aMax - aMin)) * lanes.at;
  const sMax = 200, tMax = 2.2, cMax = Math.max(...C4.custo_intervalo_R) * 1.1;
  const lab = (yy: number, s: string) => <text x={L} y={yy - 8} fontFamily={TC.font.text} fontSize={14.5} fontWeight={600} fill="#2A2E35">{s}</text>;
  const tick = (yy: number, s: string) => <text x={L - 10} y={yy + 5} textAnchor="end" fontFamily={TC.font.text} fontSize={12.5} fill="#7E8592" style={{ fontVariantNumeric: "tabular-nums" }}>{s}</text>;
  const dem = C4.demanda_kW.map((v, i) => `${i ? "L" : "M"}${X(i)},${ay(v)} H${X(i + 1)}`).join(" ");
  const soc = C4.soc.map((v, i) => `${i ? "L" : "M"}${L + i * bw},${y0.soc + (1 - (v * 200) / sMax) * lanes.soc}`).join(" ");
  const tar = C4.tarifa_R_kWh.map((v, i) => `${i ? "L" : "M"}${X(i)},${y0.tar + (1 - (v as number) / tMax) * lanes.tar} H${X(i + 1)}`).join(" ");
  return (
    <svg width={w} height={H} style={{ display: "block" }}>
      <defs>
        <clipPath id="pt-clip"><rect x={0} y={0} width={L + pw * reveal} height={H} /></clipPath>
        <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff" /><line x1="0" y1="0" x2="0" y2="6" stroke={RES.bat.cor} strokeWidth="3" /></pattern>
      </defs>
      {lab(y0.dec, "Decisões do MPC · bloco aplicado")}
      {lab(y0.at, "Atendimento · injeção por recurso × demanda realizada [kW]")}
      {lab(y0.soc, "Bateria · energia armazenada nas fronteiras [kWh]")}
      {lab(y0.tar, "Tarifa de importação [R$/kWh]")}
      {lab(y0.cus, "Custo realizado por intervalo [R$]")}
      {[-60, 0, 100].map((v) => <g key={v}><line x1={L} x2={L + pw} y1={ay(v)} y2={ay(v)} stroke={v === 0 ? "#B9BEC6" : "#E3E5E9"} strokeWidth={1} />{tick(ay(v), String(v))}</g>)}
      {[0, 200].map((v) => <g key={v}><line x1={L} x2={L + pw} y1={y0.soc + (1 - v / sMax) * lanes.soc} y2={y0.soc + (1 - v / sMax) * lanes.soc} stroke="#E3E5E9" />{tick(y0.soc + (1 - v / sMax) * lanes.soc, String(v))}</g>)}
      {[0, 2].map((v) => <g key={v}>{tick(y0.tar + (1 - v / tMax) * lanes.tar, fmtBR(v, 0))}</g>)}
      <line x1={L} x2={L + pw} y1={y0.tar + lanes.tar} y2={y0.tar + lanes.tar} stroke="#E3E5E9" />
      <line x1={L} x2={L + pw} y1={y0.cus + lanes.cus} y2={y0.cus + lanes.cus} stroke="#E3E5E9" />
      {tick(y0.cus + lanes.cus, "0")}
      {[0, 24, 48, 72, 95].map((i) => <text key={i} x={i === 95 ? X(96) : X(i) + bw / 2} y={H - 8} textAnchor={i === 95 ? "end" : "middle"} fontFamily={TC.font.text} fontSize={13} fill="#7E8592">{hhmm(i)}</text>)}
      <rect x={X(IK)} y={0} width={bw} height={H - 26} fill="rgba(17,19,24,0.06)" />
      <g clipPath="url(#pt-clip)">
        {Array.from({ length: N }).map((_, i) => <rect key={i} x={X(i) + 1.2} y={y0.dec + 2} width={bw - 2.4} height={lanes.dec - 4} rx={(bw - 2.4) / 2} fill="#141518" />)}
        {Array.from({ length: N }).map((_, i) => {
          const parts: [string, number][] = [[RES.grid.cor, C4.rede_importacao_kW[i] as number], [RES.pv.cor, C4.fv_kW[i] as number], [RES.bat.cor, C4.bat_descarga_kW[i] as number]];
          let acc = 0;
          const ch = C4.bat_carga_kW[i] as number;
          return (
            <g key={i}>
              {parts.map(([c, v], j) => { if (v <= 0.01) return null; const r = <rect key={j} x={X(i) + 0.8} y={ay(acc + v)} width={bw - 1.6} height={ay(acc) - ay(acc + v)} fill={c} />; acc += v; return r; })}
              {ch > 0.01 && <rect x={X(i) + 0.8} y={ay(0)} width={bw - 1.6} height={ay(-ch) - ay(0)} fill="url(#hatch)" />}
            </g>
          );
        })}
        <path d={dem} fill="none" stroke="#141518" strokeWidth={3} strokeLinejoin="round" />
        <path d={soc} fill="none" stroke={RES.bat.cor} strokeWidth={3} strokeDasharray="2 5" strokeLinecap="round" />
        <path d={tar} fill="none" stroke={RES.tar.cor} strokeWidth={3} />
        {C4.custo_intervalo_R.map((v, i) => { const h = ((v as number) / cMax) * lanes.cus; return <rect key={i} x={X(i) + 0.8} y={y0.cus + lanes.cus - h} width={bw - 1.6} height={h} fill={RES.cost.cor} />; })}
      </g>
    </svg>
  );
};

export const F12_SEEDS_Partitura: React.FC<FilmProps> = ({ film, cont }) => {
  const { e, f } = useE();
  const w = cont ? 1 : e(4, "smooth");
  const reveal = film ? prog(f, 16, 190, (x) => 1 - Math.pow(1 - x, 2)) : prog(f, 14, 100);
  const v = (a: (number | null)[]) => (a[IK] as number) ?? 0;
  const final = C4.custo_acumulado_R[N - 1] as number;
  const leg = [
    { c: RES.grid.cor, l: "Rede" }, { c: RES.pv.cor, l: "Solar" }, { c: RES.bat.cor, l: "Bateria" }, { c: "#141518", l: "Demanda", line: true },
    { c: RES.tar.cor, l: "Tarifa de importação", line: true }, { c: RES.cost.cor, l: "Custo" },
  ];
  return (
    <Stage t={TC}>
      <HeadC n="06" cap="SEEDS" title="Partitura do despacho" sub="rodada C4 · dados gravados da simulação" d={cont ? 12 : 0} o={film ? 1 - prog(f, 300, 312) : 1} />
      <div style={{ position: "absolute", left: M, top: 214, opacity: Math.min(1, w * 1.5), transform: `translateY(${(1 - w) * 60}px)` }}>
        <SeedsWindow w={1680} h={800} rail={8} microrrede={C4.microrrede} sub="inventário rev. 2">
          <div style={{ position: "absolute", left: 36, right: 36, top: 22, display: "flex", alignItems: "center", gap: 24 }}>
            <div>
              <div style={{ fontFamily: TC.font.text, fontSize: 24, fontWeight: 750, color: "#111" }}>C4 — CT-046 · Solar + Bateria + Rede · 02-10-2026</div>
              <div style={{ fontFamily: TC.font.text, fontSize: 15.5, color: "#5A5F68", marginTop: 3 }}>96 intervalos de 15 min · <b style={{ color: "#111" }}>R$ {fmtBR(final)}</b> realizados · déficit 0,0 kWh · valor futuro em 96 de 96 decisões</div>
            </div>
            <div style={{ flex: 1 }} />
            <SeedsTabs items={["Operação", "Decisão", "Economia", "Evidência", "Visão geral"]} active={0} size={16} />
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 16px", borderRadius: 999, border: "1px solid rgba(0,0,0,0.12)", background: "#fff", fontFamily: TC.font.text, fontSize: 15.5, fontWeight: 600 }}><FileText size={17} />Relatório PDF</div>
          </div>
          <div style={{ position: "absolute", left: 36, top: 100, width: 1176, height: 508, borderRadius: 18, background: "#fff", border: "1px solid rgba(0,0,0,0.07)", padding: "16px 22px 0", boxSizing: "border-box" }}>
            <div style={{ display: "flex", gap: 22, marginBottom: 8 }}>
              {leg.map((l) => (
                <div key={l.l} style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: TC.font.text, fontSize: 15, color: "#3E434B" }}>
                  <div style={l.line ? { width: 18, height: 0, borderTop: `3px solid ${l.c}` } : { width: 13, height: 13, borderRadius: 3, background: l.c }} />{l.l}
                </div>
              ))}
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: TC.font.text, fontSize: 15, color: "#3E434B" }}>
                <svg width={14} height={14}><rect width={14} height={14} fill="url(#hatch)" stroke={RES.bat.cor} /></svg>carga da bateria
              </div>
            </div>
            <Partitura w={1132} reveal={reveal} />
          </div>
          {/* inspetor do intervalo */}
          <div style={{ position: "absolute", left: 1236, right: 36, top: 100, ...enter(e(film ? 150 : 30)) }}>
            <div style={{ padding: "14px 20px", borderRadius: 18, background: "#fff", border: "1px solid rgba(0,0,0,0.07)" }}>
              <Label t={TC} size={14} color="#5A5F68">Intervalo {IK}</Label>
              <div style={{ fontFamily: TC.font.text, fontSize: 34, fontWeight: 760, letterSpacing: "-0.02em", color: "#111", marginTop: 2 }}>{hhmm(IK)}–{hhmm(IK + 1)}</div>
              <Label t={TC} size={13.5} color="#7E8592">médias do intervalo · America/Sao_Paulo</Label>
            </div>
            <div style={{ padding: "12px 20px", borderRadius: 18, background: "#fff", border: "1px solid rgba(0,0,0,0.07)", marginTop: 12 }}>
              <Label t={TC} size={14} weight={650} color="#2A2E35" style={{ marginBottom: 2 }}>Recursos neste intervalo</Label>
              {[
                ["#141518", "Demanda", v(C4.demanda_kW)], [RES.pv.cor, "Solar", v(C4.fv_kW)],
                [RES.bat.cor, "Bateria", v(C4.bat_descarga_kW) - v(C4.bat_carga_kW)], [RES.grid.cor, "Rede", v(C4.rede_importacao_kW)],
              ].map(([c, l, x]) => (
                <div key={l as string} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0", fontFamily: TC.font.text, fontSize: 16 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 5, background: c as string }} /><span style={{ color: "#2A2E35" }}>{l}</span>
                  <div style={{ flex: 1 }} /><b style={{ color: "#111", fontVariantNumeric: "tabular-nums" }}>{fmtBR(x as number, 1)}</b><span style={{ color: "#7E8592", fontSize: 14 }}>kW</span>
                </div>
              ))}
            </div>
            <div style={{ padding: "12px 20px", borderRadius: 18, background: "#fff", border: "1px solid rgba(0,0,0,0.07)", marginTop: 12 }}>
              <Label t={TC} size={14} weight={650} color="#2A2E35" style={{ marginBottom: 2 }}>Estados e custos</Label>
              {[
                ["Energia (kWh)", `${fmtBR(C4.soc[IK] * 200, 1)} → ${fmtBR(C4.soc[IK + 1] * 200, 1)}`],
                ["Tarifa de decisão", `${fmtBR(v(C4.tarifa_R_kWh))} R$/kWh`],
                ["Custo realizado", `R$ ${fmtBR(v(C4.custo_intervalo_R))}`],
                ["Acumulado", `R$ ${fmtBR(v(C4.custo_acumulado_R))}`],
              ].map(([a, b]) => (
                <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontFamily: TC.font.text, fontSize: 15 }}>
                  <span style={{ color: "#5A5F68" }}>{a}</span><b style={{ color: "#111", fontVariantNumeric: "tabular-nums" }}>{b}</b>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: "absolute", left: 36, right: 36, bottom: 22, display: "flex", gap: 26 }}>
            <Selo c="#2E9E57">rodada concluída · somente leitura</Selo>
            <Selo c="#2E9E57">algébrico aprovado</Selo>
            <Selo c="#6B7079" hollow>físico não validado</Selo>
            <Selo c="#C98A12">dados sintéticos de ensaio</Selo>
            <Selo c="#6B7079" hollow>simulação offline · não é operação física</Selo>
          </div>
        </SeedsWindow>
      </div>
    </Stage>
  );
};

/* ================================================================== SEEDS — comparador · desempenho · relatórios (C) */
// Valores transcritos das telas reais do SEEDS: Comparador de Rodadas (C4 × C3) e Resumo computacional da rodada C4.
const CMP = {
  a: { nome: "C4 — CT-046 · Solar + Bateria + Rede · 02-10-2026" },
  b: { nome: "C3 — CT-046 · Bateria + Rede · 02-10-2026" },
  kpis: [
    { l: "Custo realizado · A", v: "R$ 865,03", d: "−16,69 % vs. B", r: "B: R$ 1.038,31", good: true },
    { l: "Economia realizada", v: "R$ 173,28", d: "A em relação a B", r: "Referência: C3", good: true },
    { l: "Energia importada · A", v: "1.553,82 kWh", d: "−19,96 % vs. B", r: "B: 1.941,27 kWh", good: true },
    { l: "Tempo de execução · A", v: "101 s", d: "+50,75 % vs. B", r: "B: 67 s", good: false },
  ],
  desempenho: [["1.540", "resoluções MILP (HiGHS)"], ["96", "janelas MPC executadas"], ["14,5 s", "tempo acumulado do HiGHS"], ["0", "violações físicas (auditoria)"]],
};

export const F13_SEEDS_Analise: React.FC<FilmProps> = ({ cont }) => {
  const { e, f } = useE();
  const w = cont ? 1 : e(4, "smooth");
  const cu = (d: number) => prog(f, d, d + 46);
  const box = { background: "#fff", borderRadius: 18, border: "1px solid rgba(0,0,0,0.07)" } as const;
  const cum = C4.custo_acumulado_R as number[];
  const cw = 510, chh = 168, cmax = 900;
  const rv = prog(f, 30, 100);
  const path = cum.map((v, i) => `${i ? "L" : "M"}${(i / (N - 1)) * cw},${chh - (v / cmax) * chh}`).join(" ");
  return (
    <Stage t={TC}>
      <HeadC n="06" cap="SEEDS" title="Comparar, medir e relatar" sub="comparador de rodadas, desempenho computacional e relatórios" d={cont ? 12 : 0} />
      <div style={{ position: "absolute", left: M, top: 214, opacity: Math.min(1, w * 1.5), transform: `translateY(${(1 - w) * 60}px)` }}>
        <SeedsWindow w={1680} h={800} rail={8} microrrede={C4.microrrede} sub="inventário rev. 2">
          <div style={{ position: "absolute", left: 36, right: 36, top: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ fontFamily: TC.font.text, fontSize: 28, fontWeight: 760, color: "#111", letterSpacing: "-0.01em" }}>Comparador de Rodadas</div>
              <div style={{ flex: 1 }} />
              <SeedsTabs items={["Visão geral", "Operação", "Explorador", "Condições", "EMS e desempenho", "Evidências", "Relatórios", "Estudo"]} active={0} size={15} />
            </div>
            <div style={{ display: "flex", gap: 14, marginTop: 16 }}>
              {[["RODADA A", CMP.a.nome, "#7C6CF0"], ["RODADA B · REFERÊNCIA", CMP.b.nome, "#C9A24A"]].map(([k, n, c]) => (
                <div key={k} style={{ ...box, flex: 1, padding: "14px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: TC.font.text, fontSize: 12.5, fontWeight: 700, letterSpacing: "0.1em", color: "#5A5F68" }}><div style={{ width: 9, height: 9, borderRadius: 5, background: c }} />{k}<div style={{ flex: 1 }} /><span style={{ fontFamily: TC.font.mono, fontWeight: 400, letterSpacing: 0 }}>concluída</span></div>
                  <div style={{ fontFamily: TC.font.text, fontSize: 18.5, fontWeight: 700, color: "#111", marginTop: 6 }}>{n}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              <Selo c="#2E9E57" size={14}>A e B concluídas</Selo><span style={{ width: 8 }} />
              <Selo c="#2E9E57" size={14}>Mesma malha temporal (96 × 15 min)</Selo><span style={{ width: 8 }} />
              <Selo c="#C98A12" size={14}>Cenários distintos</Selo>
            </div>
            <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
              {CMP.kpis.map((k, i) => (
                <div key={k.l} style={{ ...box, flex: 1, padding: "16px 20px", opacity: Math.min(1, e(14 + i * 3) * 1.4), transform: `translateY(${(1 - e(14 + i * 3)) * 12}px)` }}>
                  <Label t={TC} size={14.5} color="#5A5F68">{k.l}</Label>
                  <div style={{ fontFamily: TC.font.display, fontSize: 36, fontWeight: 780, letterSpacing: "-0.03em", color: "#111", marginTop: 4, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{countStr(k.v, cu(16 + i * 6))}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontFamily: TC.font.text, fontSize: 14 }}>
                    <span style={{ color: k.good ? "#2E8B4E" : "#B26A00", fontWeight: 600 }}>{k.d}</span><span style={{ color: "#7E8592" }}>{k.r}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* linha inferior: custo acumulado · desempenho · relatórios */}
          <div style={{ position: "absolute", left: 36, right: 36, top: 336, bottom: 24, display: "flex", gap: 14 }}>
            <div style={{ ...box, width: 590, padding: "18px 22px", boxSizing: "border-box" }}>
              <div style={{ fontFamily: TC.font.text, fontSize: 18, fontWeight: 700, color: "#111" }}>Custo realizado acumulado · A</div>
              <Label t={TC} size={13.5} color="#7E8592">R$ ao fim de cada intervalo · rodada C4</Label>
              <svg width={cw + 40} height={chh + 40} style={{ marginTop: 14, overflow: "visible" }}>
                <defs><clipPath id="cum"><rect x={0} y={-10} width={36 + cw * rv} height={chh + 30} /></clipPath></defs>
                <g transform="translate(36,4)">
                  {[0, 300, 600, 900].map((v) => <g key={v}><line x1={0} x2={cw} y1={chh - (v / cmax) * chh} y2={chh - (v / cmax) * chh} stroke="#EDEEF1" /><text x={-8} y={chh - (v / cmax) * chh + 4} textAnchor="end" fontFamily={TC.font.text} fontSize={12} fill="#7E8592">{v}</text></g>)}
                  {[0, 24, 48, 72, 95].map((i) => <text key={i} x={(i / (N - 1)) * cw} y={chh + 22} textAnchor="middle" fontFamily={TC.font.text} fontSize={12} fill="#7E8592">{hhmm(i)}</text>)}
                </g>
                <g transform="translate(36,4)" clipPath="url(#cum)"><path d={path} fill="none" stroke="#7C6CF0" strokeWidth={3.2} strokeLinejoin="round" /></g>
              </svg>
            </div>
            <div style={{ ...box, flex: 1, padding: "18px 22px" }}>
              <div style={{ fontFamily: TC.font.text, fontSize: 18, fontWeight: 700, color: "#111" }}>EMS e desempenho · A</div>
              <Label t={TC} size={13.5} color="#7E8592">resumo computacional da rodada</Label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 16 }}>
                {CMP.desempenho.map(([a, b], i) => (
                  <div key={b} style={{ padding: "14px 16px", borderRadius: 14, background: "#F5F5F3", opacity: Math.min(1, e(30 + i * 3) * 1.4) }}>
                    <div style={{ fontFamily: TC.font.display, fontSize: 32, fontWeight: 780, color: "#111", letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>{countStr(a, cu(40 + i * 6))}</div>
                    <Label t={TC} size={14} color="#5A5F68" style={{ marginTop: 2 }}>{b}</Label>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ ...box, width: 400, padding: "18px 22px", boxSizing: "border-box", position: "relative", overflow: "hidden" }}>
              <div style={{ fontFamily: TC.font.text, fontSize: 18, fontWeight: 700, color: "#111" }}>Relatórios</div>
              <Label t={TC} size={13.5} color="#7E8592">PDF científico de cada rodada</Label>
              <div style={{ position: "relative", height: 170, marginTop: 12 }}>
                {[["A · 17 p.", 0, "#7C6CF0"], ["B · 16 p.", 1, "#C9A24A"]].map(([l, i, c]) => (
                  <div key={l as string} style={{ position: "absolute", left: 24 + (i as number) * 160, top: (i as number) * 10, width: 140, height: 170, background: "#fff", borderRadius: 6, boxShadow: "0 2px 4px rgba(0,0,0,0.06), 0 10px 26px rgba(20,24,32,0.12)", overflow: "hidden", transform: `rotate(${(i as number) ? 3 : -3}deg)`, opacity: Math.min(1, e(36 + (i as number) * 4) * 1.4) }}>
                    <div style={{ height: 12, background: "#17676A" }} />
                    <div style={{ padding: "12px 12px" }}>
                      <div style={{ fontFamily: TC.font.text, fontSize: 11, fontWeight: 800, color: "#111" }}>SEEDS</div>
                      <div style={{ fontFamily: TC.font.text, fontSize: 6.5, color: "#17676A", fontWeight: 700, marginTop: 22, letterSpacing: "0.05em" }}>RELATÓRIO DE SIMULAÇÃO DE MICRORREDE</div>
                      <div style={{ fontFamily: TC.font.text, fontSize: 12.5, fontWeight: 800, color: "#111", marginTop: 6, lineHeight: 1.15 }}>Carga CT-046 — {(i as number) ? "Bateria + Rede" : "Solar + Bateria + Rede"}</div>
                      {[90, 80, 86, 60].map((w2, j) => <div key={j} style={{ height: 4, width: `${w2}%`, background: "#E6E7EA", borderRadius: 2, marginTop: 7 }} />)}
                    </div>
                    <div style={{ position: "absolute", left: 10, bottom: 10, display: "flex", alignItems: "center", gap: 5, fontFamily: TC.font.text, fontSize: 11, fontWeight: 650, color: c as string }}><div style={{ width: 7, height: 7, borderRadius: 4, background: c as string }} />{l}</div>
                  </div>
                ))}
              </div>
              <div style={{ position: "absolute", left: 22, right: 22, bottom: 18, display: "flex", gap: 10 }}>
                {["Baixar A", "Baixar B"].map((s) => <div key={s} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, padding: "10px 0", borderRadius: 999, border: "1px solid rgba(0,0,0,0.14)", fontFamily: TC.font.text, fontSize: 15, fontWeight: 600, color: "#111" }}><Download size={15} />{s}</div>)}
              </div>
            </div>
          </div>
        </SeedsWindow>
      </div>
    </Stage>
  );
};
