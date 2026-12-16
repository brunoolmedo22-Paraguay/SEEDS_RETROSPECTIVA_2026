// Bloco 04b–d: ENCOM (B), CIM (B), PEMFC ModelLab (C).
import React from "react";
import { Img, staticFile } from "remotion";
import { ScanLine, SlidersHorizontal, Share2, FlaskConical, Activity, Box } from "lucide-react";
import { RES } from "../design/tokens";
import { Stage } from "../design/Stage";
import { Overline, Label, Body, Title } from "../design/Type";
import { Card, Pill } from "../design/Surface";
import { Tile } from "../design/Icons";
import { Paper } from "../design/Doc";
import { Bars } from "../design/Charts";
import { enter, prog, sp } from "../design/motion";
import { place } from "./motion2";
import { TXT } from "../content";
import { TB, TC, M, useE, Widget, HeadC, RuleB, Fonte } from "./kit";
import { Glyph } from "./Glyphs";

/* ================================================================== ENCOM (B) */
const EN = { navy: "#2B2A7E", green: "#139447" };

export const F05_ENCOM: React.FC = () => {
  const { e, fps, f } = useE();
  const steps = [
    { i: ScanLine, l: "Lacuna de reprodutibilidade do modelo de referência" },
    { i: SlidersHorizontal, l: "Identificação paramétrica" },
    { i: Share2, l: "Implementação reproduzível: código, dados e interface" },
  ];
  const c1 = e(6, "smooth"), c2 = e(40, "smooth");
  return (
    <Stage t={TB}>
      <Overline t={TB} color={TB.accent} style={{ position: "absolute", left: M, top: 100, ...enter(e(0)) }}>03 · Produção científica</Overline>
      <div style={{ position: "absolute", left: M, top: 150, display: "flex", alignItems: "center", gap: 24, ...enter(e(3)) }}>
        <div style={{ width: 124, height: 108, borderRadius: 20, background: "#fff", boxShadow: TB.shadow.s, border: `1px solid ${TB.hair}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Img src={staticFile("img/divulgacao/encom_logo.png")} style={{ height: 86 }} />
        </div>
        <div>
          <div style={{ fontFamily: TB.font.display, fontSize: 28, fontWeight: 760, color: TB.ink, letterSpacing: "-0.02em" }}>ENCOM 2026</div>
          <Body t={TB} size={19} style={{ marginTop: 2 }}>Apresentação oral por Jorge Javier Gimenez Ledesma</Body>
        </div>
      </div>
      <RuleB x={M} y={310} h={214} color={EN.navy} d={6} />
      <Title t={TB} size={40} weight={740} style={{ position: "absolute", left: M + 44, top: 302, width: 680, lineHeight: 1.18, ...enter(e(8), 24, 10) }}>{TXT.encomTitulo}</Title>
      <div style={{ position: "absolute", left: M, top: 570, width: 720, display: "flex", flexDirection: "column", gap: 16 }}>
        {steps.map((s, i) => (
          <div key={s.l} style={{ display: "flex", alignItems: "center", gap: 16, ...enter(e(56 + i * 16), 14, 6) }}>
            <Tile icon={s.i} size={46} color={EN.navy} bg="#ECECF6" />
            <div style={{ fontFamily: TB.font.text, fontSize: 22, fontWeight: 540, color: TB.ink, letterSpacing: "-0.01em" }}>{s.l}</div>
          </div>
        ))}
      </div>
      {(() => {
        const k = e(124, "smooth"), pop = e(124, "gentle");
        const shine = prog(f, 150, 196, (x) => x);
        return (
          <div style={{ position: "absolute", left: M, top: 790, width: 660, height: 200, borderRadius: 30, overflow: "hidden", boxSizing: "border-box", padding: "26px 36px",
            background: `linear-gradient(135deg, ${EN.navy} 0%, #3B3AA6 60%, ${EN.green} 140%)`, boxShadow: `0 26px 60px ${EN.navy}55`,
            display: "flex", alignItems: "center", gap: 26, opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * 40}px) scale(${0.9 + 0.1 * pop})`, filter: k < 1 ? `blur(${(1 - k) * 8}px)` : undefined }}>
            <div style={{ position: "absolute", top: -40, bottom: -40, width: 120, left: -160 + shine * 980, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)", transform: "skewX(-18deg)" }} />
            <div style={{ fontFamily: TB.font.display, fontSize: 150, fontWeight: 800, letterSpacing: "-0.05em", color: "#fff", lineHeight: 0.9 }}>2<span style={{ fontSize: 70, verticalAlign: "top", position: "relative", top: 8, marginLeft: 4 }}>º</span></div>
            <div>
              <div style={{ fontFamily: TB.font.display, fontSize: 54, fontWeight: 780, letterSpacing: "-0.03em", color: "#fff", lineHeight: 1 }}>melhor artigo</div>
              <div style={{ fontFamily: TB.font.text, fontSize: 22, color: "rgba(255,255,255,0.78)", marginTop: 8 }}>ENCOM 2026</div>
            </div>
          </div>
        );
      })()}
      {/* slides oficiais da apresentação */}
      <div style={{ position: "absolute", left: 1046, top: 130, opacity: Math.min(1, c1 * 1.5), transform: `translateY(${(1 - c1) * 40}px)` }}>
        <Paper src="img/divulgacao/encom_slide_titulo.png" w={720} ratio={0.5625} rot={2.2} elev={0.8} />
      </div>
      <div style={{ position: "absolute", left: 900, top: 448, opacity: Math.min(1, c2 * 1.5), transform: `translateY(${(1 - c2) * 50}px)` }}>
        <Paper src="img/divulgacao/encom_slide_curvas.png" w={880} ratio={0.5625} rot={-1.2} elev={1.2} />
      </div>
      <Label t={TB} size={15} color={TB.ink3} style={{ position: "absolute", right: M, bottom: 30, opacity: Math.min(1, f / fps) }}>
        Slides da apresentação oficial · curvas de polarização: modelo implementado × referência
      </Label>
    </Stage>
  );
};

/* ================================================================== CIM (B) */
const CIM = { mag: "#D6157E", stripe: ["#1E9BD7", "#3D58A8", "#7C2B8E", "#D6157E", "#E8462B", "#F5B21A", "#8DC63F"], m: ["#1E9BD7", "#7C2B8E", "#D6157E", "#8DC63F"] };
// Valores do resumo publicado (Olmedo et al., CIM 2026): RMSE [W] e tempo mediano amortizado por observação [µs].
const RMSE = [18.07, 7.91, 7.89, 7.91];
const TEMPO = [0.0125, 0.0204, 0.0381, 891.21];

/** Roseta de premiação (1º lugar), cores da identidade do CIM. */
const Roseta: React.FC<{ k: number; spin: number; f: number }> = ({ k, spin, f }) => {
  const R = 70, n = 18;
  const scallop = Array.from({ length: n * 2 }, (_, i) => { const a = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? R : R - 9; return `${80 + Math.cos(a) * r},${80 + Math.sin(a) * r}`; }).join(" ");
  const sh = Math.max(0, Math.min(1, (f - 120) / 30));
  return (
    <svg width={160} height={210} style={{ flexShrink: 0, overflow: "visible", opacity: Math.min(1, k * 1.5), transform: `scale(${0.4 + 0.6 * k}) rotate(${(1 - spin) * -40}deg)`, transformOrigin: "80px 80px" }}>
      <defs>
        <linearGradient id="ros-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFE27A" /><stop offset="55%" stopColor="#F5B21A" /><stop offset="100%" stopColor="#D98A00" /></linearGradient>
        <linearGradient id="ros-s" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="rgba(255,255,255,0)" /><stop offset="50%" stopColor="rgba(255,255,255,0.7)" /><stop offset="100%" stopColor="rgba(255,255,255,0)" /></linearGradient>
        <clipPath id="ros-c"><circle cx={80} cy={80} r={R - 9} /></clipPath>
      </defs>
      <path d={`M58,128 L40,${128 + 72 * k} L58,${118 + 62 * k} L72,${132 + 66 * k} L74,132 Z`} fill={CIM.mag} />
      <path d={`M102,128 L120,${128 + 72 * k} L102,${118 + 62 * k} L88,${132 + 66 * k} L86,132 Z`} fill="#7C2B8E" />
      <polygon points={scallop} fill="url(#ros-g)" stroke="#C47A00" strokeWidth={1.5} />
      <circle cx={80} cy={80} r={R - 18} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth={2} />
      <text x={80} y={88} textAnchor="middle" fontFamily={TB.font.display} fontSize={44} fontWeight={800} fill="#5A3A00" letterSpacing="-1">1º</text>
      <text x={80} y={110} textAnchor="middle" fontFamily={TB.font.text} fontSize={13} fontWeight={800} fill="#5A3A00" letterSpacing="2">LUGAR</text>
      <g clipPath="url(#ros-c)"><rect x={-60 + sh * 200} y={0} width={40} height={160} fill="url(#ros-s)" transform="skewX(-20)" /></g>
    </svg>
  );
};

export const F06_CIM: React.FC = () => {
  const { e, f } = useE();
  const g = (d: number) => [0, 1, 2, 3].map((i) => prog(f, d + i * 4, d + i * 4 + 26));
  const lg = (v: number) => Math.log10(v) + 2.2;
  const t = TB;
  return (
    <Stage t={t}>
      <Overline t={t} color={t.accent} style={{ position: "absolute", left: M, top: 100, ...enter(e(0)) }}>03 · Produção científica</Overline>
      <RuleB x={M} y={176} h={590} color={CIM.mag} />
      <div style={{ position: "absolute", left: M + 48, top: 170, width: 760 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, ...enter(e(4)) }}>
          <Img src={staticFile("img/divulgacao/cim26_emblema.png")} style={{ height: 112 }} />
          <Img src={staticFile("img/divulgacao/cim26_palavra.png")} style={{ height: 92 }} />
        </div>
        <div style={{ fontFamily: t.font.display, fontSize: 26, fontWeight: 650, color: t.ink, marginTop: 26, ...enter(e(8)) }}>Congreso Internacional Multidisciplinario</div>
        <Body t={t} size={21} style={{ marginTop: 4, ...enter(e(9)) }}>Universidad Católica · Campus Alto Paraná</Body>
        <div style={{ display: "flex", marginTop: 26, width: 620 * prog(f, 10, 34), overflow: "hidden", borderRadius: 4 }}>
          {CIM.stripe.map((c) => <div key={c} style={{ flex: "0 0 auto", width: 620 / 7, height: 7, background: c }} />)}
        </div>
        <Title t={t} size={54} weight={760} style={{ marginTop: 42, ...enter(e(14), 24, 10) }}>Avaliação de modelos fotovoltaicos</Title>
        <Body t={t} size={27} style={{ marginTop: 10, ...enter(e(16)) }}>Quatro modelos frente a dados experimentais: exatidão × custo computacional</Body>
        <div style={{ marginTop: 34, display: "flex", alignItems: "center", gap: 26 }}>
          <Roseta k={e(92, "gentle")} spin={e(92, "smooth")} f={f} />
          <div style={{ ...enter(e(104), 18, 8) }}>
            <div style={{ padding: "20px 30px", borderRadius: 26, background: CIM.mag, color: "#fff", fontFamily: t.font.display, fontSize: 33, fontWeight: 740, letterSpacing: "-0.02em", lineHeight: 1.12, boxShadow: `0 16px 40px ${CIM.mag}45`, width: 560, boxSizing: "border-box" }}>
              Reconhecimento entre os melhores trabalhos
            </div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 1190, top: 96, ...enter(e(6, "smooth"), 40, 0) }}>
        <Paper src="img/divulgacao/cim_artigo_p1.png" w={500} stack={1} elev={1} />
      </div>
      <div style={{ position: "absolute", left: 1040, top: 610, ...enter(e(46), 30, 12) }}>
        <Card t={t} r={22} elev="l" style={{ width: 760, padding: "26px 30px", boxSizing: "border-box" }}>
          <div style={{ display: "flex", gap: 40 }}>
            <div>
              <Label t={t} size={16} weight={650} color={t.ink}>Erro (RMSE)</Label>
              <Label t={t} size={13.5} color={t.ink3}>W · menor é melhor</Label>
              <div style={{ marginTop: 10 }}>
                <Bars t={t} w={320} h={190} values={RMSE} max={20} colors={CIM.m} labels={["M1", "M2", "M3", "M4"]} valueLabels={RMSE.map((v) => v.toLocaleString("pt-BR"))} grow={g(62)} font={15} gap={0.5} r={7} />
              </div>
            </div>
            <div style={{ width: 1, background: t.hair }} />
            <div>
              <Label t={t} size={16} weight={650} color={t.ink}>Custo por observação</Label>
              <Label t={t} size={13.5} color={t.ink3}>tempo mediano · µs · escala logarítmica</Label>
              <div style={{ marginTop: 10 }}>
                <Bars t={t} w={320} h={190} values={TEMPO.map(lg)} max={lg(2000)} colors={CIM.m} labels={["M1", "M2", "M3", "M4"]} valueLabels={TEMPO.map((v) => v.toLocaleString("pt-BR", { maximumFractionDigits: 4 }))} grow={g(82)} font={15} gap={0.5} r={7} />
              </div>
            </div>
          </div>
          <Label t={t} size={13} color={t.ink3} style={{ marginTop: 12 }}>Fonte: resumo do artigo publicado no CIM 2026 (M1 irradiância · M2 PVWatts · M3 Huld/PVGIS · M4 um diodo)</Label>
        </Card>
      </div>
    </Stage>
  );
};

/* ================================================================== PEMFC ModelLab (C) */
// Reconstrução simplificada da tela inicial real (v0.5.0, tema escuro original; textos da interface em espanhol, como no app).
const ML = { bg: "#0D1218", card: "#151C25", line: "#253041", ink: "#E8ECF1", ink2: "#9AA5B4", teal: "#2CC7A1", blue: "#4C8DF6" };

const MLWindow: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = TC;
  const MotorCard: React.FC<{ n: number; c: string; tit: string; desc: string; glyph: React.ReactNode }> = ({ n, c, tit, desc, glyph }) => (
    <div style={{ flex: 1, background: ML.card, border: `1px solid ${ML.line}`, borderRadius: 18, padding: "26px 28px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: -60, bottom: -60, width: 220, height: 220, borderRadius: 110, background: `radial-gradient(${c}33, transparent 70%)` }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ width: 58, height: 58, borderRadius: 14, background: `${c}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>{glyph}</div>
        <div style={{ padding: "5px 12px", borderRadius: 999, background: "rgba(44,199,161,0.12)", color: ML.teal, fontFamily: t.font.text, fontSize: 13.5, fontWeight: 600 }}>Disponible</div>
      </div>
      <div style={{ fontFamily: t.font.text, fontSize: 13.5, fontWeight: 700, letterSpacing: "0.12em", color: c, marginTop: 22 }}>MOTOR {n}</div>
      <div style={{ fontFamily: t.font.display, fontSize: 25, fontWeight: 740, color: ML.ink, letterSpacing: "-0.02em", marginTop: 6 }}>{tit}</div>
      <div style={{ fontFamily: t.font.text, fontSize: 16, lineHeight: 1.45, color: ML.ink2, marginTop: 8 }}>{desc}</div>
      <div style={{ fontFamily: t.font.text, fontSize: 16, fontWeight: 650, color: c, marginTop: 18 }}>Acceder al Motor {n} →</div>
    </div>
  );
  return (
    <div style={{ width: w, height: h, borderRadius: 30, background: ML.bg, overflow: "hidden", position: "relative", boxShadow: `${t.shadow.l}, 0 0 0 1px rgba(0,0,0,0.25)` }}>
      <div style={{ height: 44, display: "flex", alignItems: "center", gap: 8, padding: "0 18px", background: "#151A21", borderBottom: "1px solid #1F2733" }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />)}
      </div>
      <div style={{ padding: "0 44px" }}>
        <div style={{ height: 80, display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap", borderBottom: `1px solid ${ML.line}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginRight: 12 }}>
            <svg width={34} height={30} viewBox="0 0 34 30"><rect x={1.5} y={1.5} width={31} height={27} rx={7} fill="none" stroke={ML.teal} strokeWidth={2.4} />{[9, 14, 19, 24].map((x) => <line key={x} x1={x} x2={x} y1={7} y2={23} stroke={ML.teal} strokeWidth={2} />)}</svg>
            <div>
              <div style={{ fontFamily: t.font.text, fontSize: 18, fontWeight: 700, color: ML.ink }}>PEMFC ModelLab</div>
              <div style={{ fontFamily: t.font.mono, fontSize: 11.5, color: ML.ink2 }}>v0.5.0</div>
            </div>
          </div>
          {["Inicio", "Motor 1", "Motor 2", "Digitalizador", "Alcance"].map((s, i) => (
            <div key={s} style={{ padding: "8px 14px", borderRadius: 9, background: i === 0 ? "rgba(44,199,161,0.12)" : "transparent", color: i === 0 ? ML.teal : ML.ink2, fontFamily: t.font.text, fontSize: 15.5, fontWeight: 600 }}>{s}</div>
          ))}
          <div style={{ flex: 1 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: t.font.text, fontSize: 14, color: ML.teal }}><div style={{ width: 8, height: 8, borderRadius: 4, background: ML.teal }} />Guardado en este navegador</div>
        </div>
        <div style={{ textAlign: "center", marginTop: 50 }}>
          <div style={{ fontFamily: t.font.display, fontSize: 48, fontWeight: 780, letterSpacing: "-0.03em", color: ML.ink }}>Bienvenido a PEMFC ModelLab</div>
          <div style={{ fontFamily: t.font.text, fontSize: 18, lineHeight: 1.5, color: ML.ink2, marginTop: 12, maxWidth: 760, marginLeft: "auto", marginRight: "auto" }}>
            Una plataforma científica para la identificación, calibración y simulación de sistemas de celdas de combustible de membrana de intercambio protónico.
          </div>
          <div style={{ fontFamily: t.font.text, fontSize: 14, fontWeight: 700, letterSpacing: "0.16em", color: ML.teal, marginTop: 30 }}>¿QUÉ DESEAS HACER HOY?</div>
        </div>
        <div style={{ display: "flex", gap: 22, marginTop: 26 }}>
          <MotorCard n={1} c={ML.teal} tit="Identificación y calibración" desc="Registra tus dispositivos PEMFC e identifica sus parámetros experimentales para incorporarlos a un modelo digital calibrado." glyph={<Glyph tech="h2" w={34} h={30} color={ML.teal} sw={2.4} />} />
          <MotorCard n={2} c={ML.blue} tit="Simulación y análisis operacional" desc="Integra tus dispositivos registrados en un entorno de simulación para estudiar su comportamiento bajo diferentes condiciones operativas." glyph={<Activity size={30} color={ML.blue} strokeWidth={2} />} />
        </div>
      </div>
    </div>
  );
};

/** Mini gráficos qualitativos dos cartões do ModelLab (sem escala, ilustrativos). */
const pol = (x: number) => 0.95 - (0.2 * Math.log(1 + 60 * x)) / Math.log(61) - 0.28 * x - 0.3 * Math.pow(x, 9);
const MiniPlot: React.FC<{ g: "dots" | "fit" | "sim"; f: number; d: number; w: number; h: number }> = ({ g, f, d, w, h }) => {
  const n = 14, pad = 8;
  const X = (x: number) => pad + x * (w - 2 * pad), Y = (y: number) => pad + (1 - y) * (h - 2 * pad);
  const dots = Array.from({ length: n }, (_, j) => { const x = (j + 0.5) / n; return { x, y: pol(x) + Math.sin(j * 2.3) * 0.025 }; });
  const ax = <path d={`M${pad},${pad} V${h - pad} H${w - pad}`} fill="none" stroke="#C3C8D0" strokeWidth={1.5} />;
  if (g === "sim") {
    const r = Math.max(0, Math.min(1, (f - d) / 60));
    const pts = Array.from({ length: 80 }, (_, j) => { const x = j / 79; const load = x < 0.25 ? 0.2 : x < 0.5 ? 0.6 : x < 0.75 ? 0.35 : 0.8; return [X(x), Y(pol(load) * 0.9 + 0.05 + Math.sin(j * 1.7) * 0.008)]; });
    const vis = pts.slice(0, Math.max(2, Math.round(r * 80)));
    return <svg width={w} height={h}>{ax}<polyline points={vis.map((p) => p.join(",")).join(" ")} fill="none" stroke={ML.blue} strokeWidth={3} strokeLinejoin="round" />{r > 0 && r < 1 && <circle cx={vis[vis.length - 1][0]} cy={vis[vis.length - 1][1]} r={5} fill={ML.blue} />}</svg>;
  }
  const r = g === "fit" ? Math.max(0, Math.min(1, (f - d) / 50)) : 1;
  const line = Array.from({ length: 60 }, (_, j) => { const x = j / 59; return `${j ? "L" : "M"}${X(x)},${Y(pol(x))}`; }).join(" ");
  return (
    <svg width={w} height={h}>
      {ax}
      {dots.map((p, j) => { const k = g === "dots" ? Math.max(0, Math.min(1, (f - d - j * 2.5) / 8)) : 1; return <circle key={j} cx={X(p.x)} cy={Y(p.y)} r={4 * k} fill="#fff" stroke={TC.ink2} strokeWidth={1.6} />; })}
      {g === "fit" && <path d={line} fill="none" stroke={RES.h2.cor} strokeWidth={3.4} strokeDasharray={`${r * 600} 600`} strokeLinecap="round" />}
    </svg>
  );
};

export const F07_ModelLab: React.FC = () => {
  const { e, f, fps } = useE();
  const Y = 214, HH = 712, WX = M + 1110 + 24, WW = 1800 - WX;
  const kw = e(4, "smooth"), pw = sp(f, fps, 96, "smooth");
  const slot = { x: M, y: Y, w: 1110, h: HH };
  const cards = [
    { k: "Entrada", t: "Curvas de polarização", s: "dados do fabricante ou digitalizados", g: "dots" as const, c: TC.ink3 },
    { k: "Motor 1 · parametrizar", t: "Calibração da célula", s: "identificação dos parâmetros", g: "fit" as const, c: RES.h2.cor },
    { k: "Motor 2 · simular", t: "Bancadas virtuais", s: "operação da célula parametrizada", g: "sim" as const, c: ML.blue },
  ];
  const th = (HH - 3 * 20) / 4;
  return (
    <Stage t={TC}>
      <HeadC n="03" cap="Desdobramento" title="PEMFC ModelLab" sub="parametrizar células PEMFC de hidrogênio e simular em bancadas virtuais" />
      <div style={{ ...place(pw, slot, { cx: 960, cy: 600, s: 1.1 }), opacity: Math.min(1, kw * 1.4), filter: kw < 1 ? `blur(${(1 - kw) * 8}px)` : undefined }}>
        <div style={{ transform: `translateY(${(1 - kw) * 60}px)` }}><MLWindow w={1110} h={HH} /></div>
      </div>
      {cards.map((c, i) => {
        const d = 118 + i * 34;
        return (
          <Widget key={c.t} x={WX} y={Y + i * (th + 20)} w={WW} h={th} d={d} pad={22} style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 168, height: th - 44, borderRadius: 16, background: TC.surface2, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <MiniPlot g={c.g} f={f} d={d + 10} w={150} h={th - 60} />
            </div>
            <div style={{ minWidth: 0 }}>
              <Label t={TC} size={14.5} weight={700} color={c.c} style={{ letterSpacing: "0.08em", textTransform: "uppercase" }}>{c.k}</Label>
              <div style={{ fontFamily: TC.font.display, fontSize: 26, fontWeight: 760, color: TC.ink, letterSpacing: "-0.02em", marginTop: 4 }}>{c.t}</div>
              <Label t={TC} size={17} style={{ marginTop: 3 }}>{c.s}</Label>
            </div>
          </Widget>
        );
      })}
      <Widget x={WX} y={Y + 3 * (th + 20)} w={WW} h={th} d={226} pad={22} bg={EN.navy} style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 168, height: th - 44, borderRadius: 16, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Img src={staticFile("img/divulgacao/encom_logo.png")} style={{ height: th - 80 }} />
        </div>
        <div>
          <Label t={TC} size={14.5} weight={700} color="rgba(255,255,255,0.7)" style={{ letterSpacing: "0.08em", textTransform: "uppercase" }}>Base científica</Label>
          <div style={{ fontFamily: TC.font.display, fontSize: 26, fontWeight: 760, color: "#fff", letterSpacing: "-0.02em", marginTop: 4 }}>Nosso artigo do ENCOM 2026</div>
          <Label t={TC} size={17} color="rgba(255,255,255,0.78)" style={{ marginTop: 3 }}>modelo eletroquímico e estimação de parâmetros</Label>
        </div>
      </Widget>
      <div style={{ opacity: Math.min(1, e(120)) }}><Fonte t={TC} right style={{ bottom: 40 }}>Interface reconstruída a partir da versão real v0.5.0 · curvas ilustrativas</Fonte></div>
    </Stage>
  );
};
