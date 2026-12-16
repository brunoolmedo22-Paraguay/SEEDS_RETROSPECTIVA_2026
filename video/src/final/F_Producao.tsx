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
import { enter, prog } from "../design/motion";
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
      <div style={{ position: "absolute", left: M, top: 812, display: "flex", alignItems: "baseline", gap: 20, ...enter(e(130), 24, 10) }}>
        <div style={{ fontFamily: TB.font.display, fontSize: 150, fontWeight: 800, letterSpacing: "-0.05em", color: EN.navy, lineHeight: 0.9 }}>2º</div>
        <div>
          <div style={{ fontFamily: TB.font.display, fontSize: 54, fontWeight: 780, letterSpacing: "-0.03em", color: TB.ink, lineHeight: 1 }}>melhor artigo</div>
          <Body t={TB} size={22} style={{ marginTop: 6 }}>ENCOM 2026</Body>
        </div>
      </div>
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
        <div style={{ marginTop: 40, ...enter(e(96), 18, 8) }}>
          <Pill t={t} bg={CIM.mag} color="#fff" size={23} style={{ padding: "16px 28px", fontWeight: 650, boxShadow: `0 10px 30px ${CIM.mag}40` }}>Reconhecimento entre os melhores trabalhos</Pill>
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

export const F07_ModelLab: React.FC = () => {
  const { e, f } = useE();
  const Y = 214, HH = 712, WX = M + 1110 + 24, WW = 1800 - WX;
  const fluxo = [
    { k: "Entrada", t: "Curvas de polarização", s: "dados do fabricante ou digitalizados", g: "dots" },
    { k: "Motor 1", t: "Calibração", s: "identificação dos parâmetros", g: "fit" },
    { k: "Motor 2", t: "Modelo parametrizado", s: "simulação e análise operacional", g: "box" },
  ];
  const th = (HH - 3 * 20) / 4;
  const n = 14, xs = Array.from({ length: n }, (_, i) => (i + 0.5) / n);
  return (
    <Stage t={TC}>
      <HeadC n="03" cap="Desdobramento" title="PEMFC ModelLab" sub="Identificação, calibração e simulação de células PEM" />
      <div style={{ position: "absolute", left: M, top: Y, ...enter(e(4, "smooth"), 50, 0) }}>
        <MLWindow w={1110} h={HH} />
      </div>
      {fluxo.map((s, i) => (
        <Widget key={s.t} x={WX} y={Y + i * (th + 20)} w={WW} h={th} d={56 + i * 26} pad={24} style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ width: 120, height: th - 48, borderRadius: 16, background: TC.surface2, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, position: "relative" }}>
            {s.g === "box" ? <Box size={44} color={ML.blue} strokeWidth={1.8} /> : (
              <svg width={92} height={76}>
                {s.g === "fit" && <foreignObject x={0} y={0} width={92} height={76}><Glyph tech="h2" w={92} h={76} color={RES.h2.cor} sw={4} reveal={prog(f, 90, 140)} /></foreignObject>}
                {xs.map((x, j) => {
                  const y = 0.95 - (0.2 * Math.log(1 + 60 * x)) / Math.log(61) - 0.28 * x - 0.3 * Math.pow(x, 9);
                  return <circle key={j} cx={4 + x * 84} cy={4 + (1 - y) * 68 + Math.sin(j * 2.3) * 2.5} r={3.4} fill={s.g === "fit" ? "none" : "#fff"} stroke={TC.ink2} strokeWidth={1.6} />;
                })}
              </svg>
            )}
          </div>
          <div style={{ minWidth: 0 }}>
            <Label t={TC} size={15} weight={700} color={i === 2 ? ML.blue : i === 1 ? RES.h2.cor : TC.ink3} style={{ letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.k}</Label>
            <div style={{ fontFamily: TC.font.display, fontSize: 27, fontWeight: 760, color: TC.ink, letterSpacing: "-0.02em", marginTop: 4 }}>{s.t}</div>
            <Label t={TC} size={17} style={{ marginTop: 3 }}>{s.s}</Label>
          </div>
        </Widget>
      ))}
      <Widget x={WX} y={Y + 3 * (th + 20)} w={WW} h={th} d={150} pad={24} dashed bg="transparent" style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 120, height: th - 48, borderRadius: 16, border: "2px dashed #C3C8D2", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <FlaskConical size={42} color={TC.ink3} strokeWidth={1.8} />
        </div>
        <div>
          <Label t={TC} size={15} weight={700} color={TC.ink3} style={{ letterSpacing: "0.08em", textTransform: "uppercase" }}>Perspectiva</Label>
          <div style={{ fontFamily: TC.font.display, fontSize: 25, fontWeight: 740, color: TC.ink2, letterSpacing: "-0.02em", marginTop: 4 }}>Validação experimental adicional</div>
          <Label t={TC} size={17} color={TC.ink3} style={{ marginTop: 3 }}>próxima etapa · não é resultado concluído</Label>
        </div>
      </Widget>
      <Fonte t={TC} right style={{ bottom: 40 }}>Interface reconstruída a partir da versão real v0.5.0</Fonte>
    </Stage>
  );
};
