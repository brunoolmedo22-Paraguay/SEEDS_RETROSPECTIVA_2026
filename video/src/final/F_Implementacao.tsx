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

/* --------------------------------------------------- embarcação conceitual em baixa poligonagem (3D → SVG) */
type V3 = [number, number, number];
const NS = 11;
const hull = (() => {
  const st: V3[][] = [];
  for (let s = 0; s < NS; s++) {
    const u = s / (NS - 1), x = -1 + 2 * u;
    const b = 0.3 * Math.pow(Math.max(0, 1 - Math.pow(u, 2.2)), 0.6);
    const zd = 0.12 + 0.16 * Math.pow(u, 2.2), zk = -0.2 + 0.2 * Math.pow(u, 2.6);
    const sec: [number, number][] = [[b, zd], [0.93 * b, zk * 0.25 + zd * 0.2], [0.55 * b, zk + 0.03], [0, zk]];
    st.push([...sec.map(([y, z]) => [x, y, z] as V3), ...sec.slice(0, 3).reverse().map(([y, z]) => [x, -y, z] as V3)]);
  }
  return st; // NS × 7 pontos (estibordo deck → quilha → bombordo deck)
})();
const cabin = (() => {
  const u0 = 0.14, u1 = 0.52, hw = 0.19, top = 0.2;
  const zd = (u: number) => 0.12 + 0.16 * Math.pow(u, 2.2);
  const x0 = -1 + 2 * u0, x1 = -1 + 2 * u1;
  const b: V3[] = [[x0, hw, zd(u0)], [x1, hw, zd(u1)], [x1, -hw, zd(u1)], [x0, -hw, zd(u0)]];
  const t: V3[] = [[x0 + 0.03, hw - 0.03, zd(u0) + top], [x1 - 0.12, hw - 0.03, zd(u1) + top * 0.9], [x1 - 0.12, -hw + 0.03, zd(u1) + top * 0.9], [x0 + 0.03, -hw + 0.03, zd(u0) + top]];
  return { b, t };
})();

const Embarcacao: React.FC<{ w: number; h: number; wire: number; faces: number; rot: number; icons: number[] }> = ({ w, h, wire, faces, rot, icons }) => {
  const th = rot, ph = 0.2, S = w * 0.44, Fd = 3.4, cx = w / 2, cy = h * 0.56;
  const P = (v: V3) => {
    const xr = v[0] * Math.cos(th) - v[1] * Math.sin(th), yr = v[0] * Math.sin(th) + v[1] * Math.cos(th);
    const depth = yr * Math.cos(ph) + v[2] * Math.sin(ph);
    const yv = v[2] * Math.cos(ph) - yr * Math.sin(ph);
    const s = Fd / (Fd + depth);
    return { x: cx + xr * S * s, y: cy - yv * S * s, z: depth };
  };
  const L = [0.35, 0.75, 0.55];
  const shade = (a: V3, b: V3, c: V3) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const l = Math.hypot(n[0], n[1], n[2]) || 1;
    return Math.abs((n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / l);
  };
  type Face = { pts: V3[]; col: [number, number, number]; ord: number };
  const fs: Face[] = [];
  for (let s = 0; s < NS - 1; s++) for (let j = 0; j < 6; j++) fs.push({ pts: [hull[s][j], hull[s + 1][j], hull[s + 1][j + 1], hull[s][j + 1]], col: [222, 230, 242], ord: s / NS });
  for (let s = 0; s < NS - 1; s++) fs.push({ pts: [hull[s][0], hull[s + 1][0], hull[s + 1][6], hull[s][6]], col: [205, 186, 160], ord: s / NS }); // convés
  fs.push({ pts: hull[0], col: [200, 210, 226], ord: 0 }); // popa
  const { b, t } = cabin;
  for (let i = 0; i < 4; i++) fs.push({ pts: [b[i], b[(i + 1) % 4], t[(i + 1) % 4], t[i]], col: [236, 240, 247], ord: 0.5 });
  fs.push({ pts: t, col: [232, 155, 12], ord: 0.6 }); // teto com painéis FV
  const proj = fs.map((fc) => ({ ...fc, pp: fc.pts.map(P) })).sort((a, b2) => b2.pp.reduce((s, p) => s + p.z, 0) / b2.pp.length - a.pp.reduce((s, p) => s + p.z, 0) / a.pp.length);
  // arestas (ordem de popa para proa)
  const edges: [V3, V3][] = [];
  for (let s = 0; s < NS; s++) for (let j = 0; j < 6; j++) edges.push([hull[s][j], hull[s][j + 1]]);
  for (let j = 0; j < 7; j++) for (let s = 0; s < NS - 1; s++) edges.push([hull[s][j], hull[s + 1][j]]);
  for (let i = 0; i < 4; i++) edges.push([b[i], t[i]], [t[i], t[(i + 1) % 4]]);
  edges.sort((a, c) => (a[0][0] + a[1][0]) - (c[0][0] + c[1][0]));
  const nE = edges.length;
  // grade do "ambiente virtual" (plano da linha d'água)
  const grid: React.ReactNode[] = [];
  for (let i = -6; i <= 6; i++) {
    const a = P([i * 0.3, -1.8, -0.08]), c = P([i * 0.3, 1.8, -0.08]);
    const a2 = P([-1.8, i * 0.3, -0.08]), c2 = P([1.8, i * 0.3, -0.08]);
    grid.push(<line key={`g${i}`} x1={a.x} y1={a.y} x2={c.x} y2={c.y} stroke="#2B3A4F" strokeWidth={1} />, <line key={`h${i}`} x1={a2.x} y1={a2.y} x2={c2.x} y2={c2.y} stroke="#2B3A4F" strokeWidth={1} />);
  }
  const pvRoof = [0.25, 0.5, 0.75].map((q, i) => { const a = P([mix(t[0][0], t[1][0], q), t[0][1], mix(t[0][2], t[1][2], q)]), c = P([mix(t[3][0], t[2][0], q), t[3][1], mix(t[3][2], t[2][2], q)]); return <line key={i} x1={a.x} y1={a.y} x2={c.x} y2={c.y} stroke="#8A5600" strokeWidth={1.2} opacity={faces} />; });
  const anchors: { res: ResId; p: V3; dx: number; dy: number }[] = [
    { res: "pv", p: [(t[0][0] + t[1][0]) / 2, 0, t[0][2]], dx: -10, dy: -120 },
    { res: "bat", p: [-0.55, 0, 0.0], dx: -40, dy: 120 },
    { res: "h2", p: [0.1, 0, -0.02], dx: 120, dy: 96 },
  ];
  return (
    <svg width={w} height={h} style={{ display: "block" }}>
      <defs>
        <radialGradient id="vp-glow" cx="50%" cy="58%" r="60%"><stop offset="0%" stopColor="#1C3350" /><stop offset="100%" stopColor="#0B0F15" /></radialGradient>
      </defs>
      <rect width={w} height={h} fill="url(#vp-glow)" />
      <g opacity={Math.min(1, wire * 3)}>{grid}</g>
      {proj.map((fc, i) => {
        const o = Math.min(1, Math.max(0, (faces * 1.4 - fc.ord) * 2.2));
        if (o <= 0) return null;
        const k = 0.55 + 0.45 * shade(fc.pts[0], fc.pts[1], fc.pts[2]);
        const [r, g, bb] = fc.col;
        return <polygon key={i} points={fc.pp.map((p) => `${p.x},${p.y}`).join(" ")} fill={`rgb(${r * k | 0},${g * k | 0},${bb * k | 0})`} opacity={o} stroke={`rgba(255,255,255,${0.35 * o})`} strokeWidth={0.8} />;
      })}
      {pvRoof}
      {edges.map(([a, c], i) => {
        const q = Math.min(1, Math.max(0, wire * nE - i));
        if (q <= 0) return null;
        const pa = P(a), pc = P(c);
        return <line key={i} x1={pa.x} y1={pa.y} x2={pa.x + (pc.x - pa.x) * q} y2={pa.y + (pc.y - pa.y) * q} stroke="#6FD3FF" strokeWidth={1.4} opacity={0.9 * (1 - faces * 0.75)} strokeLinecap="round" />;
      })}
      {anchors.map((a, i) => {
        const k = icons[i] ?? 0; if (k <= 0.01) return null;
        const p = P(a.p), lx = p.x + a.dx * k, ly = p.y + a.dy * k;
        return (
          <g key={a.res} opacity={Math.min(1, k * 1.5)}>
            <circle cx={p.x} cy={p.y} r={5} fill={RES[a.res].cor} stroke="#fff" strokeWidth={2} />
            <line x1={p.x} y1={p.y} x2={lx} y2={ly} stroke="rgba(255,255,255,0.6)" strokeWidth={1.4} />
            <foreignObject x={lx - 22} y={ly - 22} width={44} height={44}><ResIcon id={a.res} size={44} variant="solid" /></foreignObject>
          </g>
        );
      })}
    </svg>
  );
};

export const F04a_PapelVirtual: React.FC = () => {
  const { e, f } = useE();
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
  const faces = prog(f, 246, 300, (x) => x);
  const rot = 0.32 + 0.42 * interpolate(f, [176, 380], [0, 1], cl);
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
      {/* ambiente virtual */}
      <div style={{ position: "absolute", left: VX, top: Y, width: VW, height: HH, borderRadius: TC.radius.l, overflow: "hidden", boxShadow: TC.shadow.l,
        opacity: Math.min(1, vp * 1.4), transform: `translateY(${(1 - vp) * 30}px) scale(${0.94 + 0.06 * vp})`, filter: vp < 1 ? `blur(${(1 - vp) * 8}px)` : undefined }}>
        <Embarcacao w={VW} h={HH} wire={wire} faces={faces} rot={rot} icons={[0, 1, 2].map((i) => e(298 + i * 8))} />
        <div style={{ position: "absolute", left: 24, top: 20, display: "flex", alignItems: "center", gap: 10, fontFamily: TC.font.mono, fontSize: 14, color: "#8FB8E0" }}>
          <div style={{ width: 8, height: 8, borderRadius: 4, background: f > 300 ? "#2CC7A1" : "#E89B0C" }} />{f > 300 ? "ambiente virtual · pronto" : "renderizando…"}
        </div>
      </div>
      {[EX - 38, VX - 38].map((x, i) => (
        <div key={x} style={{ position: "absolute", left: x, top: Y + HH / 2 - 13, ...enter(e(i ? 172 : 66)) }}><ChevronRight size={26} color={TC.ink3} strokeWidth={2.4} /></div>
      ))}
      {cap(PX, PW, "Modelo físico · artigo", 10)}
      {cap(EX, EW, "Implementação · código", 76)}
      {cap(VX, VW, "Ambiente virtual · embarcação", 182)}
      <Fonte t={TC} right style={{ bottom: 30 }}>Equações abstraídas · código ilustrativo · embarcação conceitual, sem escala</Fonte>
    </Stage>
  );
};

/* ================================================================== 03b · De MATLAB/Simulink a Python */
const CODE: Tok[][] = [
  [["# simulação ilustrativa de recursos energéticos", Cm]],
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

export const F04b_MatlabPython: React.FC = () => {
  const { e, f, fps } = useE();
  const T0 = 128; // início do slide (depois da fusão dos logotipos)
  let acc = 0;
  const offs = CODE.map((l) => { const o = acc; acc += l.reduce((a, t) => a + t[0].length, 0) + 1; return o; });
  const typed = (li: number) => (f - T0 - 34) * 4 - offs[li];
  const Y = 214, HH = 712, EX = M + 424;
  // fusão: MATLAB e Python se aproximam, o MATLAB se dissolve dentro do Python
  const kM = e(4, "smooth"), kP = e(26, "smooth");
  const mg = sp(f, fps, 54, "smooth", 46);
  const fly = sp(f, fps, T0 - 6, "smooth");
  const ring = prog(f, 90, 126, (x) => x);
  const mx = mix(700, 930, mg), px = mix(1220, 990, mg);
  const tabX = EX + 22 + 3 * 13 + 2 * 9 + 18 + 14 + 9, tabY = Y + 29;
  const pS = mix(1 + 0.12 * mg, 18 / 190, fly);
  const pX = mix(px, tabX, fly), pY = mix(470, tabY, fly);
  const heroOut = 1 - Math.min(1, fly * 1.6);
  const curves: { tech: Tech; res: ResId; nome: string; eixo: string }[] = [
    { tech: "pv", res: "pv", nome: "Fotovoltaica", eixo: "corrente × tensão" },
    { tech: "bat", res: "bat", nome: "Bateria", eixo: "tensão × carga extraída" },
    { tech: "wind", res: "wind", nome: "Eólica", eixo: "potência × vento" },
    { tech: "h2", res: "h2", nome: "PEMFC", eixo: "tensão × corrente" },
  ];
  return (
    <Stage t={TC}>
      <HeadC n="03" cap="Desenvolvimento computacional" title="De MATLAB/Simulink a Python" d={T0 - 4} />
      {/* — herói: fusão dos logotipos — */}
      {heroOut > 0.001 && (
        <>
          <div style={{ position: "absolute", left: mx - 95, top: 470 - 95, width: 190, height: 190, display: "flex", alignItems: "center", justifyContent: "center",
            opacity: Math.min(1, kM * 1.4) * (1 - Math.max(0, Math.min(1, (mg - 0.5) / 0.45))), transform: `scale(${(0.85 + 0.15 * kM) * (1 - 0.35 * Math.max(0, mg - 0.4))})`, filter: mg > 0.5 ? `blur(${(mg - 0.5) * 18}px)` : kM < 1 ? `blur(${(1 - kM) * 8}px)` : undefined }}>
            <Img src={staticFile("img/logos/terceiros/matlab_membrane.png")} style={{ width: 170 }} />
          </div>
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: heroOut }}>
            {ring > 0 && ring < 1 && <circle cx={960} cy={470} r={110 + ring * 260} fill="none" stroke={TC.accent} strokeOpacity={0.35 * (1 - ring)} strokeWidth={3} />}
            {ring > 0.15 && ring < 1 && <circle cx={960} cy={470} r={110 + (ring - 0.15) * 200} fill="none" stroke="#FFC836" strokeOpacity={0.4 * (1 - ring)} strokeWidth={2} />}
          </svg>
          <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", opacity: heroOut }}>
            <div style={{ position: "relative", height: 60 }}>
              <div style={{ position: "absolute", left: mx - 300, width: 600, fontFamily: TC.font.display, fontSize: 40, fontWeight: 760, letterSpacing: "-0.03em", color: TC.ink, opacity: Math.min(1, kM * 1.4) * (1 - Math.min(1, mg * 1.6)) }}>MATLAB / Simulink</div>
              <div style={{ position: "absolute", left: px - 300, width: 600, fontFamily: TC.font.display, fontSize: 40, fontWeight: 760, letterSpacing: "-0.03em", color: TC.ink, opacity: Math.min(1, kP * 1.4) }}>Python</div>
            </div>
            <div style={{ fontFamily: TC.font.text, fontSize: 26, color: TC.ink2, marginTop: 18 }}><Words text="Toda a implementação migrada para Python, de forma *modular*" d={86} st={1.8} hl={TC.accent} /></div>
          </div>
        </>
      )}
      {/* logotipo do Python: herói → ícone da aba do editor */}
      <div style={{ position: "absolute", left: pX - 95, top: pY - 95, width: 190, height: 190, zIndex: 30, opacity: Math.min(1, kP * 1.4), transform: `scale(${pS * (0.85 + 0.15 * kP)})`, filter: kP < 1 ? `blur(${(1 - kP) * 8}px)` : undefined }}>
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
        <EditorChrome file="simulacao.py" icon={null} right={<Pill t={TC} size={14} bg="#FFF4DD" color="#8A5A00">código ilustrativo</Pill>}>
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
