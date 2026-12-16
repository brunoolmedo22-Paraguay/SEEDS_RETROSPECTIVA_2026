// Bloco 03 (revisão do filme): do papel ao ambiente virtual (C) e de MATLAB/Simulink a Python (C).
// Equações abstraídas (nenhuma fórmula legível), código ilustrativo (não é o código científico) e
// embarcação conceitual em baixa poligonagem (não é o projeto da embarcação).
import React from "react";
import { Img, staticFile, interpolate } from "remotion";
import { ArrowRight, ChevronRight, Play } from "lucide-react";
import { RES, ResId } from "../design/tokens";
import { Stage } from "../design/Stage";
import { Label } from "../design/Type";
import { ResIcon } from "../design/Icons";
import { Pill } from "../design/Surface";
import { enter, sp, prog, mix } from "../design/motion";
import { TC, M, useE, Widget, HeadC, Fonte } from "./kit";
import { Words } from "./motion2";
import { Glyph, Tech } from "./Glyphs";
import { Embarcacao3D } from "./Embarcacao3D";
import PART from "./particulas_logos.json";

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ------------------------------------------------------------------ código ilustrativo com realce de sintaxe */
type Tok = [string, string];
const K = "#9B2FAE", S = "#2E7D32", N = "#B4540A", Cm = "#8A8F98", D = "#1D1F24", F = "#1F5FA8";

const Codigo: React.FC<{ lines: Tok[][]; typed: (li: number) => number; size?: number; lh?: number }> = ({ lines, typed, size = 18, lh = 1.8 }) => (
  <div style={{ fontFamily: TC.font.mono, fontSize: size, lineHeight: lh }}>
    {lines.map((line, li) => {
      const chars = line.reduce((a, t) => a + t[0].length, 0);
      const show = Math.max(0, Math.min(chars, typed(li)));
      let rem = show;
      return (
        <div key={li} style={{ display: "flex", whiteSpace: "pre" }}>
          <div style={{ width: 56, textAlign: "right", paddingRight: 20, color: "#B5BAC3", flexShrink: 0 }}>{li + 1}</div>
          <div>
            {line.map(([s, c], ti) => { const v = s.slice(0, Math.max(0, rem)); rem -= s.length; return <span key={ti} style={{ color: c }}>{v}</span>; })}
            {show > 0 && show < chars && <span style={{ display: "inline-block", width: 2, height: size + 4, background: TC.accent, verticalAlign: "middle", marginLeft: 1 }} />}
          </div>
        </div>
      );
    })}
  </div>
);

const EditorChrome: React.FC<{ file: string; children: React.ReactNode; icon?: React.ReactNode; right?: React.ReactNode }> = ({ file, children, icon, right }) => (
  <>
    <div style={{ height: 58, display: "flex", alignItems: "center", gap: 9, padding: "0 22px", borderBottom: `1px solid ${TC.hair}`, background: "#F2F3F6" }}>
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />)}
      <div style={{ marginLeft: 18, display: "flex", alignItems: "center", gap: 8, padding: "7px 14px", borderRadius: 9, background: "#fff", fontFamily: TC.font.mono, fontSize: 15, color: TC.ink, boxShadow: "0 1px 2px rgba(0,0,0,0.06)" }}>
        <div style={{ width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>{file}
      </div>
      <div style={{ flex: 1 }} />
      {right}
    </div>
    {children}
  </>
);

/* ================================================================== 03a · Do papel ao ambiente virtual */
const BLOCOS: { res: ResId; tech: Tech; nome: string }[] = [
  { res: "pv", tech: "pv", nome: "Fotovoltaica" },
  { res: "bat", tech: "bat", nome: "Bateria" },
  { res: "wind", tech: "wind", nome: "Eolica" },
  { res: "h2", tech: "h2", nome: "PEMFC" },
];
const ASS: Record<ResId, string> = { pv: "potencia(self, irradiancia, temperatura)", bat: "tensao(self, corrente, soc)", wind: "potencia(self, vento)", h2: "tensao(self, corrente, temperatura)" } as Record<ResId, string>;
const CODE2: Tok[][] = BLOCOS.flatMap((b) => [
  [["class ", K], [b.nome, RES[b.res].cor], ["(Recurso):", D]],
  [["    def ", K], [ASS[b.res].split("(")[0], F], ["(" + ASS[b.res].split("(")[1], D]],
  [["        return ", K], ["self.", D], ["modelo_fisico", F], ["(...)", D]],
] as Tok[][]);

/** Folha de artigo com blocos de equação ABSTRATOS (barras e símbolos genéricos, nada legível). */
const Folha: React.FC<{ w: number; h: number; mark: (i: number) => number; lift: (i: number) => number }> = ({ w, h, mark, lift }) => {
  const by = (i: number) => 150 + i * 100;
  return (
    <div style={{ width: w, height: h, background: "#fff", borderRadius: 8, boxShadow: "0 2px 4px rgba(0,0,0,0.05), 0 18px 44px rgba(20,24,32,0.14)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 30, top: 30, right: 30 }}>
        <div style={{ height: 10, width: "84%", background: "#2A2E35", borderRadius: 3 }} />
        <div style={{ height: 10, width: "58%", background: "#2A2E35", borderRadius: 3, marginTop: 9 }} />
        <div style={{ height: 6, width: "40%", background: "#C9CDD4", borderRadius: 3, marginTop: 14 }} />
        {[96, 88, 93].map((v, j) => <div key={j} style={{ height: 5, width: `${v}%`, background: "#E4E6EA", borderRadius: 3, marginTop: j ? 7 : 16 }} />)}
      </div>
      {BLOCOS.map((b, i) => {
        const m = mark(i), c = RES[b.res].cor;
        return (
          <div key={b.res} style={{ position: "absolute", left: 30, right: 30, top: by(i), height: 76 }}>
            <div style={{ position: "absolute", left: -8, top: 6, height: 50, width: `${m * 104}%`, background: `${c}26`, borderRadius: 8 }} />
            <div style={{ position: "absolute", left: 6, top: 12, display: "flex", alignItems: "center", gap: 10, opacity: 1 - lift(i) * 0.7 }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, border: `2.5px solid ${m > 0.5 ? c : "#9AA0AA"}` }} />
              <div style={{ width: 26, height: 4, background: "#9AA0AA", borderRadius: 2 }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
                <div style={{ width: 70, height: 6, background: m > 0.5 ? c : "#7D838D", borderRadius: 3 }} />
                <div style={{ width: 90, height: 2.5, background: "#7D838D" }} />
                <div style={{ width: 54, height: 6, background: "#7D838D", borderRadius: 3 }} />
              </div>
              <div style={{ width: 16, height: 16, borderRadius: 8, border: "2.5px solid #9AA0AA" }} />
              <div style={{ width: 64, height: 6, background: "#9AA0AA", borderRadius: 3 }} />
            </div>
            <div style={{ position: "absolute", right: 4, top: 22, fontFamily: TC.font.mono, fontSize: 13, color: "#AEB3BB" }}>({i + 1})</div>
            {[0, 1].map((j) => <div key={j} style={{ position: "absolute", left: 0, top: 64 + j * 0, height: 4, width: `${80 - i * 7}%`, background: "#ECEDF0", borderRadius: 2 }} />)}
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------- painel da navegação (ilustrativo, sem escala) */
// Demanda de propulsão ~ v³ + carga de bordo; FV constante; a PEMFC acompanha devagar (dinâmica lenta)
// e a bateria cobre o transitório — por isso a participação da bateria sobe quando a embarcação acelera.
type Hud = { t0: number; v: number[]; pv: number[]; pem: number[]; bat: number[] };
const energia = (f: number, t0: number, speed: (q: number) => number): Hud => {
  const out: Hud = { t0, v: [], pv: [], pem: [], bat: [] };
  let pem = 0.06;
  for (let q = t0; q <= f; q++) {
    const v = speed(q), P = 0.1 + 0.9 * v * v * v, pv = 0.16;
    pem += (Math.min(0.62, Math.max(0, P - pv)) - pem) / 46;
    out.v.push(v); out.pv.push(Math.min(P, pv)); out.pem.push(Math.min(pem, Math.max(0, P - pv))); out.bat.push(Math.max(0, P - pv - pem));
  }
  return out;
};
const PainelEnergia: React.FC<{ f: number; k: number; h: Hud }> = ({ f, k, h }) => {
  if (k <= 0.01) return null;
  const W = 470, CH = 200, N = 320; // janela do gráfico em frames
  const n = h.v.length, v = h.v[n - 1] ?? 0;
  const xs = (i: number) => (i / N) * W;
  const ys = (x: number) => CH - x * CH * 0.92;
  const stack = (sel: (i: number) => [number, number]) => {
    let top = "", bot = "";
    for (let i = 0; i < n; i++) { const [a, b] = sel(i); top += `${i ? "L" : "M"}${xs(i).toFixed(1)},${ys(b).toFixed(1)}`; bot = `L${xs(i).toFixed(1)},${ys(a).toFixed(1)}` + bot; }
    return top + bot + "Z";
  };
  const fontes: { id: ResId; nome: string; a: (i: number) => [number, number] }[] = [
    { id: "pv", nome: "Fotovoltaica", a: (i) => [0, h.pv[i]] },
    { id: "h2", nome: "PEMFC", a: (i) => [h.pv[i], h.pv[i] + h.pem[i]] },
    { id: "bat", nome: "Bateria", a: (i) => [h.pv[i] + h.pem[i], h.pv[i] + h.pem[i] + h.bat[i]] },
  ];
  const tot = (h.pv[n - 1] ?? 0) + (h.pem[n - 1] ?? 0) + (h.bat[n - 1] ?? 0) || 1;
  const share = [h.pv[n - 1] ?? 0, h.pem[n - 1] ?? 0, h.bat[n - 1] ?? 0].map((x) => x / tot);
  const ang = -120 + 240 * v;
  const G = 120;
  const arc = (a0: number, a1: number, r: number) => { const p = (a: number) => [G + r * Math.sin((a * Math.PI) / 180), G - r * Math.cos((a * Math.PI) / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0},${y0} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1}`; };
  const lab = (t: string) => <div style={{ fontFamily: TC.font.text, fontSize: 15, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.72)" }}>{t}</div>;
  return (
    <div style={{ position: "absolute", right: 64, top: 150, width: W + 56, padding: 28, boxSizing: "border-box", borderRadius: 30, background: "rgba(6,28,48,0.5)", backdropFilter: "blur(18px)", border: "1px solid rgba(255,255,255,0.16)",
      boxShadow: "0 30px 80px rgba(2,16,30,0.35)", opacity: Math.min(1, k * 1.4), transform: `translateX(${(1 - k) * 60}px)`, filter: k < 1 ? `blur(${(1 - k) * 8}px)` : undefined }}>
      {lab("Velocidade")}
      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 6 }}>
        <svg width={G * 2} height={G * 1.55}>
          <path d={arc(-120, 120, 96)} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth={14} strokeLinecap="round" />
          {v > 0.005 && <path d={arc(-120, ang, 96)} fill="none" stroke="url(#vel-g)" strokeWidth={14} strokeLinecap="round" />}
          {Array.from({ length: 13 }, (_, i) => { const a = (-120 + 20 * i) * Math.PI / 180; return <line key={i} x1={G + 74 * Math.sin(a)} y1={G - 74 * Math.cos(a)} x2={G + 66 * Math.sin(a)} y2={G - 66 * Math.cos(a)} stroke="rgba(255,255,255,0.4)" strokeWidth={2} />; })}
          <line x1={G} y1={G} x2={G + 82 * Math.sin(ang * Math.PI / 180)} y2={G - 82 * Math.cos(ang * Math.PI / 180)} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
          <circle cx={G} cy={G} r={9} fill="#fff" />
          <defs><linearGradient id="vel-g" x1="0" x2="1"><stop offset="0%" stopColor="#8EF0DC" /><stop offset="100%" stopColor="#FFC836" /></linearGradient></defs>
        </svg>
        <div style={{ flex: 1 }}>
          {fontes.map((fo, i) => (
            <div key={fo.id} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: TC.font.text, fontSize: 18, fontWeight: 650, color: "#fff" }}>
                <div style={{ width: 12, height: 12, borderRadius: 4, background: RES[fo.id].cor }} />{fo.nome}
              </div>
              <div style={{ height: 8, borderRadius: 4, background: "rgba(255,255,255,0.14)", marginTop: 7 }}>
                <div style={{ width: `${share[i] * 100}%`, height: 8, borderRadius: 4, background: RES[fo.id].cor }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 14 }}>{lab("Participação por fonte")}</div>
      <svg width={W} height={CH + 8} style={{ marginTop: 12, display: "block" }}>
        {[0.25, 0.5, 0.75, 1].map((g) => <line key={g} x1={0} x2={W} y1={ys(g)} y2={ys(g)} stroke="rgba(255,255,255,0.08)" />)}
        <line x1={0} x2={W} y1={CH} y2={CH} stroke="rgba(255,255,255,0.3)" />
        {fontes.map((fo) => <path key={fo.id} d={stack(fo.a)} fill={RES[fo.id].cor} opacity={0.9} />)}
        {n > 1 && <line x1={xs(n - 1)} x2={xs(n - 1)} y1={0} y2={CH} stroke="rgba(255,255,255,0.5)" strokeDasharray="3 5" />}
      </svg>
    </div>
  );
};

export const F04a_PapelVirtual: React.FC = () => {
  const { e, f, fps } = useE();
  const Y = 226, HH = 620;
  const PX = M, PW = 430, EX = PX + PW + 50, EW = 600, VX = EX + EW + 50, VW = 1800 - VX;
  const mark = (i: number) => prog(f, 40 + i * 14, 62 + i * 14);
  const lift = (i: number) => prog(f, 92 + i * 14, 124 + i * 14);
  const start = (blk: number) => 108 + blk * 14;
  const typed = (li: number) => {
    const blk = Math.floor(li / 3), inBlk = li % 3;
    const prev = CODE2.slice(blk * 3, blk * 3 + inBlk).reduce((a, l) => a + l.reduce((b2, t) => b2 + t[0].length, 0), 0);
    return (f - start(blk)) * 4.2 - prev;
  };
  const run = f >= 196 && f < 206 ? 1 : 0;
  const vp = e(176, "smooth");
  const wire = prog(f, 192, 262, (x) => x);
  const faces = prog(f, 246, 306, (x) => x);
  const day = prog(f, 256, 316);
  // o ambiente virtual toma a tela inteira e a embarcação parte
  const XP = 318;
  const ex = sp(f, fps, XP, "smooth", 50);
  // perfil de velocidade (ilustrativo): parte, cruza e depois acelera
  const ss = (x: number) => x * x * (3 - 2 * x);
  const ACC = XP + 168;
  const speed = (q: number) => 0.55 * prog(q, XP + 10, XP + 90, ss) + 0.45 * prog(q, ACC, ACC + 56, ss);
  const nav = speed(f);
  // distância percorrida = integral da velocidade (a água desliza sob o casco)
  let dist = 0; for (let q = XP + 10; q < f; q++) dist += 0.0135 * speed(q);
  const hud = energia(f, XP, speed);
  const FL = XP + 74;
  const flow = [0, 1, 2, 3].map((i) => prog(f, FL + i * 18, FL + i * 18 + 30, (x) => x));
  const labels = [0, 1, 2, 3].map((i) => e(FL + 8 + i * 18));
  const vx = mix(VX, 0, ex), vy = mix(Y, 0, ex), vw = mix(VW, 1920, ex), vh = mix(HH, 1080, ex);
  const orbit = interpolate(f, [176, 680], [0, 1], cl);
  const cam = {
    th: mix(-0.62, -0.22, orbit), ph: mix(0.6, 0.7, ex),
    S: mix(VW * 0.36, 500, ex), cx: vw * mix(0.5, 0.42, ex), cy: vh * mix(0.52, 0.58, ex),
  };
  const back = 1 - ex;
  const cap = (x: number, w: number, txt: string, d: number) => (
    <div style={{ position: "absolute", left: x, top: Y + HH + 22, width: w, textAlign: "center", ...enter(e(d)) }}>
      <Label t={TC} size={18} weight={650} color={TC.ink2}>{txt}</Label>
    </div>
  );
  // pílulas que viajam do bloco da equação até a linha correspondente do código
  const pills = BLOCOS.map((b, i) => {
    const q = prog(f, 96 + i * 14, 120 + i * 14, (x) => 1 - Math.pow(1 - x, 3));
    if (q <= 0 || q >= 1) return null;
    const x0 = PX + 40, y0 = Y + 150 + i * 100 + 24, x1 = EX + 76, y1 = Y + 58 + 26 + i * 3 * 37 + 6;
    const arc = Math.sin(q * Math.PI) * -60;
    return <div key={b.res} style={{ position: "absolute", left: mix(x0, x1, q), top: mix(y0, y1, q) + arc, width: mix(180, 240, q), height: 26, borderRadius: 13, background: RES[b.res].cor, opacity: 1 - q * 0.4, boxShadow: `0 8px 20px ${RES[b.res].cor}66`, zIndex: 20 }} />;
  });
  return (
    <Stage t={TC}>
      <div style={{ position: "absolute", inset: 0, opacity: back, filter: ex > 0.01 ? `blur(${ex * 10}px)` : undefined, transform: `scale(${1 - 0.05 * ex})` }}>
        <HeadC n="03" cap="Desenvolvimento computacional" title="Do papel ao ambiente virtual" sub="modelos físicos convertidos em código" />
        {/* artigo */}
        <div style={{ position: "absolute", left: PX, top: Y, ...enter(e(4, "smooth"), 40, 10) }}>
          <div style={{ transform: `rotate(${mix(-2.5, -1, e(4, "smooth"))}deg)` }}>
            <Folha w={PW} h={HH} mark={mark} lift={lift} />
          </div>
        </div>
        {/* editor */}
        <Widget x={EX} y={Y} w={EW} h={HH} d={70} pad={0} style={{ background: "#FBFBFC" }}>
          <EditorChrome file="recursos.py" icon={<Img src={staticFile("img/logos/terceiros/python.svg")} style={{ width: 17 }} />}
            right={<div style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 14px", borderRadius: 999, background: run ? "#1A1A1A" : "#E6EDF7", color: run ? "#fff" : TC.accent, fontFamily: TC.font.text, fontSize: 14, fontWeight: 650, transform: `scale(${1 - run * 0.05})`, ...enter(e(150)) }}><Play size={13} fill="currentColor" />simular</div>}>
            <div style={{ padding: "26px 0" }}><Codigo lines={CODE2} typed={typed} size={18.5} lh={2.0} /></div>
          </EditorChrome>
        </Widget>
        {pills}
        {[EX - 38, VX - 38].map((x, i) => (
          <div key={x} style={{ position: "absolute", left: x, top: Y + HH / 2 - 13, ...enter(e(i ? 172 : 66)) }}><ChevronRight size={26} color={TC.ink3} strokeWidth={2.4} /></div>
        ))}
        {cap(PX, PW, "Modelo físico · artigo", 10)}
        {cap(EX, EW, "Implementação · código", 76)}
        {cap(VX, VW, "Ambiente virtual · embarcação", 182)}
      </div>
      {/* ambiente virtual (cresce até ocupar a tela) */}
      <div style={{ position: "absolute", left: vx, top: vy, width: vw, height: vh, borderRadius: TC.radius.l * (1 - ex), overflow: "hidden", boxShadow: ex < 0.99 ? TC.shadow.l : undefined,
        opacity: Math.min(1, vp * 1.4), transform: `translateY(${(1 - vp) * 30}px) scale(${0.94 + 0.06 * vp})`, filter: vp < 1 ? `blur(${(1 - vp) * 8}px)` : undefined }}>
        <Embarcacao3D w={vw} h={vh} f={f} cam={cam} wire={wire} faces={faces} day={day} nav={nav} dist={dist} flow={flow} labels={labels} />
        <div style={{ position: "absolute", left: mix(24, 120, ex), top: mix(20, 64, ex), display: "flex", alignItems: "center", gap: 10, fontFamily: TC.font.mono, fontSize: mix(14, 17, ex), color: day > 0.5 ? "rgba(255,255,255,0.85)" : "#8FB8E0" }}>
          <div style={{ width: 8, height: 8, borderRadius: 4, background: f > 306 ? "#2CC7A1" : "#E89B0C" }} />{f < 306 ? "renderizando…" : f < XP + 20 ? "ambiente virtual · pronto" : "ambiente virtual · simulando"}
        </div>
        <div style={{ position: "absolute", left: 120, top: 104, fontFamily: TC.font.display, fontSize: 64, fontWeight: 770, letterSpacing: "-0.035em", lineHeight: 1.06, color: "#fff", opacity: ex, width: 900, textShadow: "0 4px 30px rgba(4,30,52,0.35)" }}>
          <Words text="Simulando a embarcação movida a *hidrogênio verde*" d={XP + 30} st={2.6} hl="#8EF0DC" />
        </div>
        <PainelEnergia f={f} k={e(XP + 62, "smooth") * ex} h={hud} />
      </div>
      <div style={{ opacity: back }}><Fonte t={TC} right style={{ bottom: 30 }}>Equações abstraídas · código ilustrativo · embarcação conceitual, sem escala</Fonte></div>
    </Stage>
  );
};

/* ================================================================== 03b · De MATLAB/Simulink a Python */
const CODE: Tok[][] = [
  [["# simulação de recursos energéticos", Cm]],
  [["from ", K], ["recursos ", D], ["import ", K], ["Fotovoltaica, Bateria, Eolica, PEMFC", D]],
  [],
  [["recursos ", D], ["= ", D], ["[", D]],
  [["    Fotovoltaica", F], ["(modelo=", D], ['"um_diodo"', S], ["),", D]],
  [["    Bateria", F], ["(modelo=", D], ['"circuito_2RC"', S], ["),", D]],
  [["    Eolica", F], ["(curva=", D], ['"catalogo"', S], ["),", D]],
  [["    PEMFC", F], ["(modelo=", D], ['"eletroquimico"', S], ["),", D]],
  [["]", D]],
  [],
  [["for ", K], ["recurso ", D], ["in ", K], ["recursos:", D]],
  [["    serie ", D], ["= ", D], ["recurso.", D], ["simular", F], ["(perfil, passo=", D], ["60", N], [")", D]],
  [["    painel.", D], ["adicionar", F], ["(recurso.nome, serie)", D]],
];

const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const PM = (PART.m as [number, number, string][]).map(([x, y, c]) => ({ x, y, c: hx(c) }));
const PP = (PART.p as [number, number, string][]).map(([x, y, c]) => ({ x, y, c: hx(c) }));
const io3 = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** Transição: o logotipo do MATLAB se desfaz em partículas (amostradas do próprio logotipo) que voam e se
 *  reagrupam no logotipo do Python; ao fim, o logotipo original do Python assume o lugar. */
const Particulas: React.FC<{ f: number; d0: number; cx: number; cy: number; R: number }> = ({ f, d0, cx, cy, R }) => {
  if (f < d0 || f > d0 + 96) return null;
  const fade = 1 - prog(f, d0 + 78, d0 + 92, (x) => x);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, zIndex: 25 }}>
      {PM.map((m, i) => {
        const pp = PP[i];
        const h = Math.sin(i * 12.9898) * 43758.5453, rnd = h - Math.floor(h);
        const di = ((m.x + 1) / 2) * 26 + rnd * 12;
        const q = io3(Math.max(0, Math.min(1, (f - d0 - 4 - di) / 42)));
        const bump = Math.sin(Math.PI * q);
        const x = mix(m.x, pp.x, q), y = mix(m.y, pp.y, q);
        const ang = 1.1 * bump * (rnd > 0.5 ? 1 : 0.7), rr = 1 + (0.45 + 0.5 * rnd) * bump;
        const X = (x * Math.cos(ang) - y * Math.sin(ang)) * rr, Yy = (x * Math.sin(ang) + y * Math.cos(ang)) * rr;
        const c = m.c.map((v, k) => Math.round(mix(v, pp.c[k], Math.min(1, q * 1.2))));
        const o = Math.min(1, (f - d0) / 5) * fade;
        return <circle key={i} cx={cx + X * R} cy={cy + Yy * R} r={R * 0.026 * (1 + 0.5 * bump)} fill={`rgb(${c[0]},${c[1]},${c[2]})`} opacity={o * (0.85 + 0.15 * (1 - bump))} />;
      })}
    </svg>
  );
};

export const F04b_MatlabPython: React.FC = () => {
  const { e, f, fps } = useE();
  const T0 = 200; // início do slide (depois da transição dos logotipos)
  let acc = 0;
  const offs = CODE.map((l) => { const o = acc; acc += l.reduce((a, t) => a + t[0].length, 0) + 1; return o; });
  const typed = (li: number) => (f - T0 - 34) * 4 - offs[li];
  const Y = 214, HH = 712, EX = M + 424;
  const HX = 960, HY = 610, HS = 260, D0 = 72;
  const kM = e(22, "smooth");
  const pyIn = prog(f, D0 + 70, D0 + 88, (x) => x);
  const fly = sp(f, fps, T0 - 6, "smooth");
  const ring = prog(f, D0 + 76, D0 + 112, (x) => x);
  const tabX = EX + 22 + 3 * 13 + 2 * 9 + 18 + 14 + 9, tabY = Y + 29;
  const pS = mix(HS / 190, 18 / 190, fly);
  const pX = mix(HX, tabX, fly), pY = mix(HY, tabY, fly);
  const heroOut = 1 - Math.min(1, fly * 1.6);
  const mOut = prog(f, D0, D0 + 6, (x) => x);
  const curves: { tech: Tech; res: ResId; nome: string; eixo: string }[] = [
    { tech: "pv", res: "pv", nome: "Fotovoltaica", eixo: "corrente × tensão" },
    { tech: "bat", res: "bat", nome: "Bateria", eixo: "tensão × carga extraída" },
    { tech: "wind", res: "wind", nome: "Eólica", eixo: "potência × vento" },
    { tech: "h2", res: "h2", nome: "PEMFC", eixo: "tensão × corrente" },
  ];
  const lbl = (txt: string, o: number) => (
    <div style={{ position: "absolute", left: 0, right: 0, top: HY + HS / 2 + 34, textAlign: "center", fontFamily: TC.font.display, fontSize: 36, fontWeight: 740, letterSpacing: "-0.03em", color: TC.ink2, opacity: o * heroOut, transform: `translateY(${(1 - o) * 12}px)` }}>{txt}</div>
  );
  return (
    <Stage t={TC}>
      <HeadC n="03" cap="Desenvolvimento computacional" title="De MATLAB/Simulink a Python" d={T0 - 4} />
      {/* — herói: frase-ponte + transição de partículas — */}
      {heroOut > 0.001 && (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: TC.font.display, fontSize: 70, fontWeight: 760, letterSpacing: "-0.035em", lineHeight: 1.1, color: TC.ink }}>
            <Words text="A implementação passou de" d={4} st={2.4} out={T0 - 30} />
            <br />
            <Words text="MATLAB a *Python*." d={18} st={3} hl="#3776AB" out={T0 - 26} />
          </div>
          <div style={{ position: "absolute", left: HX - HS / 2, top: HY - HS / 2, width: HS, height: HS, display: "flex", alignItems: "center", justifyContent: "center",
            opacity: Math.min(1, kM * 1.4) * (1 - mOut), transform: `scale(${0.85 + 0.15 * kM})`, filter: kM < 1 ? `blur(${(1 - kM) * 8}px)` : undefined }}>
            <Img src={staticFile("img/logos/terceiros/matlab_membrane.png")} style={{ width: HS, height: HS, objectFit: "contain" }} />
          </div>
          {lbl("MATLAB / Simulink", Math.min(1, kM * 1.4) * (1 - prog(f, D0 + 4, D0 + 22, (x) => x)))}
          {lbl("Python", prog(f, D0 + 74, D0 + 96))}
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: heroOut }}>
            {ring > 0 && ring < 1 && <circle cx={HX} cy={HY} r={140 + ring * 260} fill="none" stroke="#3776AB" strokeOpacity={0.35 * (1 - ring)} strokeWidth={3} />}
            {ring > 0.15 && ring < 1 && <circle cx={HX} cy={HY} r={140 + (ring - 0.15) * 200} fill="none" stroke="#FFC836" strokeOpacity={0.45 * (1 - ring)} strokeWidth={2} />}
          </svg>
          <Particulas f={f} d0={D0} cx={HX} cy={HY} R={HS / 2} />
        </>
      )}
      {/* logotipo do Python: herói → ícone da aba do editor */}
      <div style={{ position: "absolute", left: pX - 95, top: pY - 95, width: 190, height: 190, zIndex: 30, opacity: pyIn, transform: `scale(${pS})` }}>
        <Img src={staticFile("img/logos/terceiros/python.svg")} style={{ width: 190, height: 190 }} />
      </div>
      {/* — slide — */}
      <Widget x={M} y={Y} w={400} h={HH} d={T0} pad={36}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Img src={staticFile("img/logos/terceiros/matlab_membrane.png")} style={{ width: 40 }} />
          <Label t={TC} size={18} weight={650} color={TC.ink3}>Ambiente previsto</Label>
        </div>
        <div style={{ fontFamily: TC.font.display, fontSize: 32, fontWeight: 760, letterSpacing: "-0.025em", color: TC.ink, marginTop: 8 }}>MATLAB / Simulink</div>
        <svg width={328} height={420} style={{ marginTop: 34 }}>
          {[0, 1, 2].map((row) => {
            const y = 20 + row * 140, cols = ["#8A919C", RES[(["pv", "bat", "h2"] as ResId[])[row]].cor, "#8A919C"];
            const k = e(T0 + 8 + row * 6);
            return (
              <g key={row} opacity={Math.min(1, k * 1.4)}>
                {[0, 1, 2].map((c) => (
                  <g key={c}>
                    <rect x={c * 120} y={y} width={88} height={64} rx={10} fill={c === 1 ? "#fff" : TC.surface2} stroke={cols[c]} strokeWidth={c === 1 ? 2.6 : 1.6} />
                    {c === 1 && <foreignObject x={c * 120 + 16} y={y + 8} width={56} height={48}><Glyph tech={(["pv", "bat", "h2"] as Tech[])[row]} w={56} h={46} color={cols[1]} sw={2.4} /></foreignObject>}
                    {c < 2 && <path d={`M${c * 120 + 88},${y + 32} H${c * 120 + 116}`} stroke="#8A919C" strokeWidth={1.8} markerEnd="url(#arr)" />}
                  </g>
                ))}
              </g>
            );
          })}
          <defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8A919C" /></marker></defs>
        </svg>
        <div style={{ position: "absolute", left: 36, right: 36, bottom: 34, display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", borderRadius: 16, background: "#E6EDF7", ...enter(e(T0 + 30)) }}>
          <ArrowRight size={22} color={TC.accent} strokeWidth={2.4} />
          <Label t={TC} size={18} weight={600} color={TC.accent}>Implementação migrada para Python</Label>
        </div>
      </Widget>
      <Widget x={EX} y={Y} w={720} h={HH} d={T0 + 4} pad={0} style={{ background: "#FBFBFC" }}>
        <EditorChrome file="simulacao.py" icon={null}>
          <div style={{ padding: "26px 0" }}><Codigo lines={CODE} typed={typed} size={18} /></div>
        </EditorChrome>
      </Widget>
      {curves.map((c, i) => {
        const w = (1680 - 424 - 720 - 24 - 24) / 2, h = (HH - 24) / 2;
        const x = M + 424 + 720 + 24 + (i % 2) * (w + 24), y = Y + Math.floor(i / 2) * (h + 24);
        return (
          <Widget key={c.tech} x={x} y={y} w={w} h={h} d={T0 + 12 + i * 4} pad={26}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <ResIcon id={c.res} size={40} variant="tint" />
              <div style={{ fontFamily: TC.font.display, fontSize: 22, fontWeight: 740, color: TC.ink, letterSpacing: "-0.02em" }}>{c.nome}</div>
            </div>
            <div style={{ marginTop: 26 }}>
              <Glyph tech={c.tech} w={w - 52} h={h - 148} color={RES[c.res].cor} sw={3.4} axes="#C3C8D0" area reveal={Math.min(1, Math.max(0, (f - T0 - 110 - i * 18) / 50))} />
            </div>
            <Label t={TC} size={14.5} color={TC.ink3} style={{ marginTop: 12 }}>{c.eixo}</Label>
          </Widget>
        );
      })}
      <div style={{ opacity: Math.min(1, e(T0 + 40)) }}><Fonte t={TC} right style={{ bottom: 40 }}>Código e curvas ilustrativos · o código científico original não é exibido</Fonte></div>
    </Stage>
  );
};
