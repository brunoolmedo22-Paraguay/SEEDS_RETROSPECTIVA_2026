// Embarcação conceitual em baixa poligonagem, renderizada quadro a quadro em SVG (3D → 2D).
// Câmera elevada (vista 3/4 de cima), casco branco com faixa de linha d'água, convés em réguas de madeira,
// cabine com janelas e teto de células FV, tanques de H₂ e escotilha da bateria. A água é uma malha
// low-poly com ondas, reflexo do sol e névoa de distância; o rastro (onda de Kelvin + esteira da hélice)
// e o fluxo de energia são ilustrativos. Nada aqui é um modelo validado ou em escala.
import React from "react";
import { Cog } from "lucide-react";
import { RES, ResId } from "../design/tokens";
import { ResIcon } from "../design/Icons";

type V3 = [number, number, number];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const cl01 = (x: number) => Math.max(0, Math.min(1, x));
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const avg = (ps: V3[]): V3 => { const s: V3 = [0, 0, 0]; ps.forEach((p) => { s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; }); return [s[0] / ps.length, s[1] / ps.length, s[2] / ps.length]; };
const bil = (q: V3[], s: number, t: number): V3 => { // q = [b0, b1, t1, t0]
  const a: V3 = [lerp(q[0][0], q[1][0], s), lerp(q[0][1], q[1][1], s), lerp(q[0][2], q[1][2], s)];
  const b: V3 = [lerp(q[3][0], q[2][0], s), lerp(q[3][1], q[2][1], s), lerp(q[3][2], q[2][2], s)];
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
};
const rgb = (c: number[], k = 1) => `rgb(${Math.min(255, c[0] * k) | 0},${Math.min(255, c[1] * k) | 0},${Math.min(255, c[2] * k) | 0})`;
const mixc = (a: number[], b: number[], t: number) => a.map((v, i) => lerp(v, b[i], t));

/* ------------------------------------------------------------------ geometria (eixo x = popa → proa, z = vertical) */
const NS = 18, NP = 7;
const bd = (u: number) => 0.3 * Math.pow(Math.max(0, 1 - Math.pow(u, 2.6)), 0.55); // meia-boca no convés
const bw = (u: number) => (u >= 0.985 ? 0 : 0.262 * Math.pow(Math.max(0, 1 - Math.pow(u / 0.985, 2.3)), 0.62)); // meia-boca na linha d'água
const zd = (u: number) => 0.13 + 0.09 * u * u; // tosamento: o convés sobe para a proa
const xOf = (u: number) => -1 + 2 * u;
const uOf = (x: number) => (x + 1) / 2;
const ST = Array.from({ length: NS }, (_, s) => {
  const u = s / (NS - 1), x = xOf(u), xw = x - 0.07 * Math.pow(u, 3);
  const B = bd(u), W = bw(u), Z = zd(u);
  // perfil de um bordo: convés → meio → topo da faixa → linha d'água
  const prof: [number, number, number][] = [[x, B, Z], [lerp(x, xw, 0.5), lerp(B, W, 0.5) + 0.006, Z * 0.48], [lerp(x, xw, 0.88), lerp(B, W, 0.9), 0.034], [xw, W, 0]];
  return { u, x, Z, B, prof };
});

type Face = { pts: V3[]; col: number[]; ref?: V3; kids?: { pts: V3[]; col: number[]; glow?: number[]; g?: number; spec?: boolean }[]; ord: number; edge?: string };

const buildBoat = () => {
  const sides: Face[] = [], deck: Face[] = [], rails: Face[] = [], objs: { c: V3; faces: Face[] }[] = [];
  const WHITE = [240, 243, 247], STRIPE = [14, 158, 142], WOOD = [[196, 158, 116], [186, 146, 104], [204, 167, 124]];
  for (let s = 0; s < NS - 1; s++) {
    const A = ST[s], Bq = ST[s + 1];
    for (const sg of [1, -1]) {
      for (let j = 0; j < 3; j++) {
        const p = (S: typeof A, k: number): V3 => [S.prof[k][0], sg * S.prof[k][1], S.prof[k][2]];
        sides.push({ pts: [p(A, j), p(Bq, j), p(Bq, j + 1), p(A, j + 1)], col: j === 2 ? STRIPE : WHITE, ref: [lerp(A.x, Bq.x, 0.5), 0, 0.08], ord: A.u });
      }
      rails.push({ pts: [[A.x, sg * A.B, A.Z], [Bq.x, sg * Bq.B, Bq.Z], [Bq.x, sg * Bq.B * 0.985, Bq.Z + 0.032], [A.x, sg * A.B * 0.985, A.Z + 0.032]], col: [250, 251, 253], ord: A.u });
    }
    for (let j = 0; j < NP; j++) {
      const a = -1 + (2 * j) / NP, b = -1 + (2 * (j + 1)) / NP;
      const z = (S: typeof A, y: number) => S.Z + 0.012 * (1 - y * y);
      deck.push({ pts: [[A.x, a * A.B, z(A, a)], [Bq.x, a * Bq.B, z(Bq, a)], [Bq.x, b * Bq.B, z(Bq, b)], [A.x, b * A.B, z(A, b)]], col: WOOD[(j + (s % 2) * (j % 3 === 0 ? 1 : 0)) % 3], ord: A.u, edge: "rgba(110,76,44,0.55)" });
    }
  }
  // espelho de popa
  const T0 = ST[0];
  const tr: V3[] = [...T0.prof.map((p) => [p[0], p[1], p[2]] as V3), ...T0.prof.slice().reverse().map((p) => [p[0], -p[1], p[2]] as V3)];
  sides.push({ pts: tr, col: [226, 232, 240], ref: [0, 0, 0.08], ord: 0 });

  // cabine (caixa com para-brisa inclinado), janelas e teto com células FV
  const ua = 0.3, ub = 0.6, hw = 0.175, H = 0.15;
  const x0 = xOf(ua), x1 = xOf(ub), z0 = zd(ua) + 0.01, z1 = zd(ub) + 0.01;
  const b: V3[] = [[x0, -hw, z0], [x1, -hw, z1], [x1, hw, z1], [x0, hw, z0]];
  const t: V3[] = [[x0 + 0.02, -hw + 0.02, z0 + H], [x1 - 0.09, -hw + 0.02, z0 + H], [x1 - 0.09, hw - 0.02, z0 + H], [x0 + 0.02, hw - 0.02, z0 + H]];
  const cc = avg([...b, ...t]);
  const GLASS = [26, 44, 66];
  const cab: Face[] = [];
  for (let i = 0; i < 4; i++) {
    const q: V3[] = [b[i], b[(i + 1) % 4], t[(i + 1) % 4], t[i]];
    const front = i === 1;
    const win = front ? [bil(q, 0.06, 0.18), bil(q, 0.94, 0.18), bil(q, 0.94, 0.88), bil(q, 0.06, 0.88)] : i === 3 ? [bil(q, 0.25, 0.3), bil(q, 0.75, 0.3), bil(q, 0.75, 0.82), bil(q, 0.25, 0.82)] : [bil(q, 0.06, 0.48), bil(q, 0.94, 0.48), bil(q, 0.94, 0.86), bil(q, 0.06, 0.86)];
    const kids = [{ pts: win, col: GLASS, spec: true }];
    if (i === 0 || i === 2) kids.push({ pts: [bil(q, 0.36, 0.47), bil(q, 0.38, 0.47), bil(q, 0.38, 0.87), bil(q, 0.36, 0.87)], col: [236, 240, 246], spec: false });
    cab.push({ pts: q, col: [244, 246, 250], ref: cc, kids, ord: 0.5 });
  }
  const cells: { pts: V3[]; col: number[]; glow: number[]; g: number; spec: boolean }[] = [];
  const NC = 7, NR = 3, gp = 0.012;
  for (let i = 0; i < NC; i++) for (let j = 0; j < NR; j++) {
    const s0 = i / NC + gp, s1 = (i + 1) / NC - gp, r0 = j / NR + gp * 2, r1 = (j + 1) / NR - gp * 2;
    const q: V3[] = [t[0], t[1], t[2], t[3]];
    cells.push({ pts: [bil(q, s0, r0), bil(q, s1, r0), bil(q, s1, r1), bil(q, s0, r1)].map((p) => [p[0], p[1], p[2] + 0.002] as V3), col: [30, 48, 102], glow: [232, 155, 12], g: (i + j * 0.7) / NC, spec: true });
  }
  cab.push({ pts: t, col: [205, 210, 218], ref: cc, kids: cells, ord: 0.6 });
  objs.push({ c: cc, faces: cab });

  // tanques de hidrogênio (cilindros ao longo de x, faixa verde-azulada)
  for (const yc of [-0.115, 0.115]) {
    const r = 0.052, xs = [-0.9, -0.78, -0.73, -0.52], N = 10;
    const zc = zd(uOf(-0.7)) + 0.004 + r;
    const ring = (x: number) => Array.from({ length: N }, (_, k) => [x, yc + r * Math.cos((2 * Math.PI * k) / N), zc + r * Math.sin((2 * Math.PI * k) / N)] as V3);
    const c: V3 = [-0.71, yc, zc];
    const faces: Face[] = [];
    for (let sgm = 0; sgm < 3; sgm++) {
      const r0 = ring(xs[sgm]), r1 = ring(xs[sgm + 1]);
      for (let k = 0; k < N; k++) faces.push({ pts: [r0[k], r1[k], r1[(k + 1) % N], r0[(k + 1) % N]], col: sgm === 1 ? [14, 158, 142] : [232, 240, 244], ref: [lerp(xs[sgm], xs[sgm + 1], 0.5), yc, zc], ord: 0.3 });
    }
    faces.push({ pts: ring(xs[0]), col: [214, 224, 230], ref: c, ord: 0.3 }, { pts: ring(xs[3]), col: [214, 224, 230], ref: c, ord: 0.3 });
    objs.push({ c, faces });
  }
  // escotilha da bateria (no convés, entre os tanques)
  const zb = zd(uOf(-0.7)) + 0.016;
  objs.push({ c: [-0.72, 0, zb], faces: [{ pts: [[-0.86, -0.045, zb], [-0.58, -0.045, zb], [-0.58, 0.045, zb], [-0.86, 0.045, zb]], col: [124, 77, 219], ord: 0.3, kids: [{ pts: [[-0.84, -0.03, zb + 0.002], [-0.6, -0.03, zb + 0.002], [-0.6, 0.03, zb + 0.002], [-0.84, 0.03, zb + 0.002]], col: [150, 110, 236], glow: [200, 175, 255], g: 0 }] }] });
  // arestas para a fase de "wireframe" (popa → proa)
  const edges: [V3, V3][] = [];
  for (let s = 0; s < NS; s++) for (const sg of [1, -1]) for (let j = 0; j < 3; j++) edges.push([[ST[s].prof[j][0], sg * ST[s].prof[j][1], ST[s].prof[j][2]], [ST[s].prof[j + 1][0], sg * ST[s].prof[j + 1][1], ST[s].prof[j + 1][2]]]);
  for (let s = 0; s < NS - 1; s++) for (const sg of [1, -1]) for (let j = 0; j < 4; j++) edges.push([[ST[s].prof[j][0], sg * ST[s].prof[j][1], ST[s].prof[j][2]], [ST[s + 1].prof[j][0], sg * ST[s + 1].prof[j][1], ST[s + 1].prof[j][2]]]);
  for (let s = 0; s < NS; s++) edges.push([[ST[s].x, ST[s].B, ST[s].Z], [ST[s].x, -ST[s].B, ST[s].Z]]);
  for (let i = 0; i < 4; i++) edges.push([b[i], t[i]], [t[i], t[(i + 1) % 4]], [b[i], b[(i + 1) % 4]]);
  edges.sort((a, c) => (a[0][0] + a[1][0]) - (c[0][0] + c[1][0]));
  return { sides, deck, rails, objs, edges, roof: t, cab: { x0, x1, z0, H } };
};
const BOAT = buildBoat();

/* ------------------------------------------------------------------ água */
const wave = (x: number, y: number, tt: number) =>
  0.03 * Math.sin(3.1 * x + 1.6 * y + 1.1 * tt) + 0.02 * Math.sin(-2.2 * x + 3.6 * y + 1.5 * tt) + 0.009 * Math.sin(5.6 * x - 2.3 * y + 2.3 * tt) + 0.006 * Math.sin(8.3 * x + 6.1 * y + 3.1 * tt);
const NX = 40, NY = 30;
const WX = Array.from({ length: NX + 1 }, (_, i) => -5.6 + (11.2 * i) / NX);
const WY = Array.from({ length: NY + 1 }, (_, j) => -3.2 + Math.pow(j / NY, 1.45) * 12.5);
const hash = (i: number, j: number) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };

export type Cam = { th: number; ph: number; S: number; cx: number; cy: number };

export const Embarcacao3D: React.FC<{
  w: number; h: number; f: number; cam: Cam;
  wire: number; faces: number; day: number; nav: number; dist: number;
  flow: number[]; labels: number[];
}> = ({ w, h, f, cam, wire, faces, day, nav, dist, flow, labels }) => {
  const { th, ph, S, cx, cy } = cam, Fd = 6.5;
  const tt = f / 30;
  // balanço da embarcação (arfagem, cabeceio, jogo)
  const heave = 0.006 * Math.sin(tt * 1.7), pitch = 0.018 * Math.sin(tt * 1.3 + 0.6) * (0.5 + 0.5 * nav), roll = 0.026 * Math.sin(tt * 1.05);
  const boat = (v: V3): V3 => {
    let [x, y, z] = v;
    const y1 = y * Math.cos(roll) - z * Math.sin(roll), z1 = y * Math.sin(roll) + z * Math.cos(roll);
    const x2 = x * Math.cos(pitch) - z1 * Math.sin(pitch), z2 = x * Math.sin(pitch) + z1 * Math.cos(pitch);
    return [x2, y1, z2 + heave];
  };
  const camPos: V3 = (() => { const yr = -Fd * Math.cos(ph), z = Fd * Math.sin(ph); return [yr * Math.sin(th), yr * Math.cos(th), z]; })();
  const P = (v: V3) => {
    const xr = v[0] * Math.cos(th) - v[1] * Math.sin(th), yr = v[0] * Math.sin(th) + v[1] * Math.cos(th);
    const depth = yr * Math.cos(ph) - v[2] * Math.sin(ph);
    const yv = v[2] * Math.cos(ph) + yr * Math.sin(ph);
    const s = Fd / (Fd + depth);
    return { x: cx + xr * S * s, y: cy - yv * S * s, z: depth };
  };
  const SUN = norm([-0.45, -0.55, 0.72]);
  const pts = (ps: V3[]) => ps.map((p) => { const q = P(p); return `${q.x.toFixed(1)},${q.y.toFixed(1)}`; }).join(" ");
  const nrm = (ps: V3[], ref?: V3) => {
    let n = norm(cross(sub(ps[1], ps[0]), sub(ps[ps.length - 1], ps[0])));
    if (ref && dot(n, sub(avg(ps), ref)) < 0) n = [-n[0], -n[1], -n[2]];
    return n;
  };
  const visible = (ps: V3[], n: V3) => dot(n, sub(camPos, avg(ps))) > 0;

  // cores do ambiente: "renderizando" (escuro) → dia (claro)
  const SKY_T = mixc([11, 17, 26], [196, 222, 240], day), SKY_B = mixc([20, 34, 52], [226, 238, 247], day);
  const FOG = mixc([16, 26, 40], [214, 232, 244], day);
  const DEEP = [12, 86, 136], SHAL = [84, 182, 224];

  /* água */
  const water: React.ReactNode[] = [];
  const sh = dist; // deslocamento da água (a embarcação avança em +x): a própria malha desliza sob o casco
  const CW = 11.2 / NX, k0 = Math.floor(sh / CW), fr = sh - k0 * CW;
  const XS = Array.from({ length: NX + 2 }, (_, i) => -5.6 + CW * i - fr); // colunas que escorregam para a popa
  if (faces > 0.001) {
    const Hm = XS.map((x) => WY.map((y) => wave(x + sh, y, tt)));
    for (let j = NY - 1; j >= 0; j--) for (let i = 0; i <= NX; i++) {
      const I = i + k0; // índice no mundo: cor e padrão viajam com o triângulo
      const v00: V3 = [XS[i], WY[j], Hm[i][j]], v10: V3 = [XS[i + 1], WY[j], Hm[i + 1][j]], v11: V3 = [XS[i + 1], WY[j + 1], Hm[i + 1][j + 1]], v01: V3 = [XS[i], WY[j + 1], Hm[i][j + 1]];
      const tris: V3[][] = (((I + j) % 2) + 2) % 2 ? [[v00, v10, v11], [v00, v11, v01]] : [[v00, v10, v01], [v10, v11, v01]];
      tris.forEach((q, ti) => {
        const n = norm(cross(sub(q[1], q[0]), sub(q[2], q[0])));
        const nn: V3 = n[2] < 0 ? [-n[0], -n[1], -n[2]] : n;
        const c = avg(q), V = norm(sub(camPos, c)), Hh = norm([SUN[0] + V[0], SUN[1] + V[1], SUN[2] + V[2]]);
        const lam = cl01(dot(nn, SUN)), spec = Math.pow(cl01(dot(nn, Hh)), 46);
        let col = mixc(DEEP, SHAL, cl01((lam - 0.6) * 2.0 + (hash(I * 2 + ti, j) - 0.5) * 0.16));
        col = mixc(col, [236, 248, 255], cl01(spec * 1.3));
        const dpt = P(c).z;
        col = mixc(col, FOG, cl01((dpt - 1.2) / 5.5));
        const r = Math.hypot(c[0] / 5.4, (c[1] + 0.6) / 9.5);
        const o = faces * cl01((1 - r) * 5);
        if (o <= 0.01) return;
        water.push(<polygon key={`w${I}-${j}-${ti}`} points={pts(q)} fill={rgb(col)} stroke={rgb(col)} strokeWidth={0.6} opacity={o} />);
      });
    }
    // flocos de espuma presos à água: passam pela embarcação e se esticam em riscos com a velocidade
    const NF = 140, LX = 11.2;
    for (let k = 0; k < NF; k++) {
      const x = ((((hash(k, 41) * LX - sh) % LX) + LX) % LX) - LX / 2;
      const y = -2.6 + Math.pow(hash(k, 43), 1.3) * 9.5;
      if (Math.abs(y) < 0.42 && x > -1.15 && x < 1.1) continue; // sob o casco
      const len = 0.03 + 0.2 * nav * (0.6 + 0.6 * hash(k, 47)), wd = 0.008 + 0.01 * hash(k, 53);
      const r = Math.hypot(x / 5.4, (y + 0.6) / 9.5);
      const o = faces * cl01((1 - r) * 4) * (0.25 + 0.35 * hash(k, 59)) * (0.55 + 0.45 * Math.sin(tt * 2.1 + k));
      if (o <= 0.02) continue;
      const z = wave(x + sh, y, tt) + 0.004;
      const ps: V3[] = [[x - len, y, z], [x - len * 0.5, y + wd, z], [x + 0.02, y + wd * 0.6, z], [x + 0.03, y, z], [x + 0.02, y - wd * 0.6, z], [x - len * 0.5, y - wd, z]];
      water.push(<polygon key={`fl${k}`} points={pts(ps)} fill="#F2FAFF" opacity={o} />);
    }
  }
  /* grade do ambiente virtual (fase de wireframe) */
  const grid: React.ReactNode[] = [];
  const go = Math.min(1, wire * 3) * (1 - faces);
  if (go > 0.01) for (let i = -8; i <= 8; i++) {
    const a = P([i * 0.35, -2.6, 0]), c = P([i * 0.35, 3.4, 0]), a2 = P([-2.8, i * 0.35, 0]), c2 = P([2.8, i * 0.35, 0]);
    grid.push(<line key={`g${i}`} x1={a.x} y1={a.y} x2={c.x} y2={c.y} stroke="#2F4D6E" strokeWidth={1} opacity={go} />, <line key={`h${i}`} x1={a2.x} y1={a2.y} x2={c2.x} y2={c2.y} stroke="#2F4D6E" strokeWidth={1} opacity={go} />);
  }

  /* rastro: ondas de Kelvin, esteira da hélice e bigode de proa (partículas determinísticas) */
  const foam: React.ReactNode[] = [];
  const fo = faces * nav;
  if (fo > 0.01) {
    const blob = (x: number, y: number, rr: number, o: number, k: string) => {
      const ps: V3[] = Array.from({ length: 7 }, (_, a) => [x + rr * 1.6 * Math.cos((a / 7) * 2 * Math.PI), y + rr * Math.sin((a / 7) * 2 * Math.PI), wave(x + sh, y, tt) + 0.004] as V3);
      foam.push(<polygon key={k} points={pts(ps)} fill="#fff" opacity={o} />);
    };
    // água revolta atrás da popa (faixa clara em V)
    const vband = (sg: number) => {
      const ps: V3[] = [];
      for (let q = 0; q <= 10; q++) { const a2 = q * 0.32; ps.push([-1.0 - a2, sg * (0.16 + 0.3 * a2), wave(-1.0 - a2 + sh, sg * (0.16 + 0.3 * a2), tt) + 0.003]); }
      for (let q = 10; q >= 0; q--) { const a2 = q * 0.32; ps.push([-1.0 - a2, sg * (0.06 + 0.04 * a2), wave(-1.0 - a2 + sh, 0, tt) + 0.003]); }
      foam.push(<polygon key={`vb${sg}`} points={pts(ps)} fill="#EAF6FF" opacity={fo * 0.16} />);
    };
    vband(1); vband(-1);
    const NK = 64;
    for (let i = 0; i < NK; i++) {
      const ph0 = ((i / NK) + dist * 0.31) % 1, age = ph0 * 3.2;
      for (const sg of [1, -1]) {
        const jit = (hash(i, sg) - 0.5) * (0.05 + 0.08 * ph0), jx = (hash(sg, i) - 0.5) * 0.06;
        blob(-1.02 - age + jx, sg * (0.2 + 0.34 * age) + jit, (0.012 + 0.02 * age) * (0.6 + 0.8 * hash(i, 7 + sg)), fo * Math.pow(1 - ph0, 1.6) * (0.35 + 0.4 * hash(i, 3 + sg)), `k${i}${sg}`);
      }
      const jit2 = (hash(i, 11) - 0.5) * (0.06 + 0.2 * ph0);
      blob(-1.04 - age * 0.9, jit2, (0.02 + 0.045 * ph0) * (0.6 + 0.8 * hash(i, 13)), fo * Math.pow(1 - ph0, 1.2) * (0.45 + 0.4 * hash(i, 5)), `c${i}`);
    }
    // bigode de proa: faixa de espuma colada ao casco, mais larga perto da proa
    for (const sg of [1, -1]) {
      const inn: V3[] = [], out: V3[] = [];
      for (let q = 0; q <= 12; q++) {
        const u = 0.3 + (0.68 * q) / 12, x = xOf(u) - 0.07 * Math.pow(u, 3), W0 = bw(Math.min(0.975, u));
        const wd = 0.012 + 0.05 * Math.pow((u - 0.3) / 0.68, 2) * (0.75 + 0.25 * Math.sin(tt * 6 + q));
        inn.push([x, sg * W0, wave(x + sh, sg * W0, tt) + 0.004]);
        out.push([x - 0.02, sg * (W0 + wd), wave(x + sh, sg * (W0 + wd), tt) + 0.004]);
      }
      foam.push(<polygon key={`bw${sg}`} points={pts([...inn, ...out.reverse()])} fill="#fff" opacity={fo * 0.6} />);
    }
  }
  /* sombra do casco na água (assenta a embarcação) */
  const shadow = faces > 0.01 ? (() => {
    const ps: V3[] = [];
    for (let s = 0; s < NS; s++) ps.push([ST[s].prof[3][0] + 0.03, ST[s].prof[3][1] + 0.05, 0.002]);
    for (let s = NS - 1; s >= 0; s--) ps.push([ST[s].prof[3][0] + 0.03, -ST[s].prof[3][1] + 0.02, 0.002]);
    return <polygon points={pts(ps)} fill="#06243C" opacity={0.32 * faces} style={{ filter: "blur(6px)" }} />;
  })() : null;

  /* embarcação */
  const drawFace = (fc: Face, key: string, cull: boolean, out: React.ReactNode[], fade = 1) => {
    const ps = fc.pts.map(boat);
    const ref = fc.ref ? boat(fc.ref) : undefined;
    const n = nrm(ps, ref);
    if (cull && ref && !visible(ps, n)) return;
    const o = fade * cl01((faces * 1.5 - fc.ord) * 2.4);
    if (o <= 0.01) return;
    const nU: V3 = ref ? n : (n[2] < 0 ? [-n[0], -n[1], -n[2]] : n);
    const k = 0.62 + 0.42 * cl01(dot(nU, SUN));
    out.push(<polygon key={key} points={pts(ps)} fill={rgb(fc.col, k)} stroke={fc.edge ?? rgb(fc.col, k * 0.92)} strokeWidth={fc.edge ? 0.7 : 0.6} opacity={o} />);
    fc.kids?.forEach((kd, ki) => {
      const kp = kd.pts.map(boat);
      let col = kd.col.map((v) => v * k);
      if (kd.spec) {
        const V = norm(sub(camPos, avg(kp))), Hh = norm([SUN[0] + V[0], SUN[1] + V[1], SUN[2] + V[2]]);
        col = mixc(col, [190, 215, 240], cl01(Math.pow(cl01(dot(nU, Hh)), 12) * 0.9));
      }
      if (kd.glow) col = mixc(col, kd.glow, cl01(glowOf(kd.glow) * (0.55 + 0.45 * Math.sin(tt * 5 - (kd.g ?? 0) * 6))));
      out.push(<polygon key={`${key}k${ki}`} points={pts(kp)} fill={rgb(col)} opacity={o} />);
    });
  };
  const glowOf = (g: number[]) => (g[0] === 232 ? flow[0] ?? 0 : flow[2] ?? 0) * 0.55;
  const boatEls: React.ReactNode[] = [];
  const depthOf = (fc: Face) => P(avg(fc.pts.map(boat))).z;
  [...BOAT.sides].sort((a, b) => depthOf(b) - depthOf(a)).forEach((fc, i) => drawFace(fc, `s${i}`, true, boatEls));
  [...BOAT.deck].sort((a, b) => depthOf(b) - depthOf(a)).forEach((fc, i) => drawFace(fc, `d${i}`, false, boatEls));
  [...BOAT.rails].sort((a, b) => depthOf(b) - depthOf(a)).forEach((fc, i) => drawFace(fc, `r${i}`, false, boatEls));
  [...BOAT.objs].sort((a, b) => P(boat(b.c)).z - P(boat(a.c)).z).forEach((ob, oi) =>
    [...ob.faces].sort((a, b) => depthOf(b) - depthOf(a)).forEach((fc, i) => drawFace(fc, `o${oi}-${i}`, true, boatEls)));

  /* arestas do wireframe */
  const nE = BOAT.edges.length;
  const wireEls = wire > 0 && faces < 1 ? BOAT.edges.map(([a, c], i) => {
    const q = cl01(wire * nE * 1.05 - i);
    if (q <= 0) return null;
    const pa = P(boat(a)), pc = P(boat(c));
    return <line key={`e${i}`} x1={pa.x} y1={pa.y} x2={pa.x + (pc.x - pa.x) * q} y2={pa.y + (pc.y - pa.y) * q} stroke="#6FD3FF" strokeWidth={1.3} opacity={0.9 * (1 - faces)} strokeLinecap="round" />;
  }) : null;

  /* fluxo de energia (ilustrativo): FV, H₂ e bateria → barramento → motor */
  const { x0, z0, H } = BOAT.cab;
  const zA = zd(uOf(-0.7)) + 0.03;
  const BUS: V3 = [-0.47, 0, zA];
  const paths: { res: ResId | "motor"; cor: string; pts: V3[] }[] = [
    { res: "pv", cor: RES.pv.cor, pts: [[-0.05, 0, z0 + H + 0.01], [x0 + 0.03, 0, z0 + H + 0.01], [x0 - 0.005, 0, z0 + 0.02], BUS] },
    { res: "h2", cor: RES.h2.cor, pts: [[-0.6, -0.115, zA + 0.06], [-0.52, -0.06, zA], BUS] },
    { res: "bat", cor: RES.bat.cor, pts: [[-0.66, 0, zA - 0.01], BUS] },
    { res: "motor", cor: "#F2F4F7", pts: [BUS, [-0.98, 0, zA], [-1.0, 0, 0.06]] },
  ];
  const flowEls = paths.map((pa, i) => {
    const k = flow[i] ?? 0; if (k <= 0.01) return null;
    const pp = pa.pts.map((p) => P(boat(p)));
    const d = pp.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    let len = 0; for (let q = 1; q < pp.length; q++) len += Math.hypot(pp[q].x - pp[q - 1].x, pp[q].y - pp[q - 1].y);
    return (
      <g key={pa.res} opacity={Math.min(1, k * 1.4)}>
        <polyline points={d} fill="none" stroke={pa.cor} strokeWidth={9} strokeOpacity={0.22} strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={d} fill="none" stroke={pa.cor} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${len}`} strokeDashoffset={len * (1 - cl01(k * 1.2))} />
        <polyline points={d} fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeDasharray="3 15" strokeDashoffset={-f * 1.6} opacity={cl01(k * 2 - 1)} />
      </g>
    );
  });
  const busP = P(boat(BUS));
  const lab: { res: ResId | "motor"; at: V3; dx: number; dy: number; txt: string }[] = [
    { res: "pv", at: [-0.1, 0.05, z0 + H], dx: 40, dy: -150, txt: "Fotovoltaica" },
    { res: "h2", at: [-0.62, -0.115, zA + 0.08], dx: -40, dy: 170, txt: "Hidrogênio · PEMFC" },
    { res: "bat", at: [-0.7, 0.02, zA], dx: -210, dy: -130, txt: "Bateria" },
    { res: "motor", at: [-1.0, 0, 0.07], dx: -140, dy: 96, txt: "Motor elétrico" },
  ];
  const labEls = lab.map((l, i) => {
    const k = labels[i] ?? 0; if (k <= 0.01) return null;
    const p = P(boat(l.at)), lx = p.x + l.dx * (0.7 + 0.3 * k), ly = p.y + l.dy * (0.7 + 0.3 * k);
    const cor = l.res === "motor" ? "#3B4250" : RES[l.res].cor;
    return (
      <g key={l.res} opacity={Math.min(1, k * 1.5)}>
        <circle cx={p.x} cy={p.y} r={5.5} fill={cor} stroke="#fff" strokeWidth={2} />
        <line x1={p.x} y1={p.y} x2={lx} y2={ly} stroke="rgba(255,255,255,0.85)" strokeWidth={1.6} />
        <foreignObject x={lx - 26} y={ly - 26} width={260} height={52}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, transform: `scale(${0.85 + 0.15 * k})`, transformOrigin: "26px 26px" }}>
            {l.res === "motor"
              ? <div style={{ width: 52, height: 52, borderRadius: 14, background: cor, display: "flex", alignItems: "center", justifyContent: "center" }}><Cog size={30} color="#fff" strokeWidth={2.2} /></div>
              : <ResIcon id={l.res} size={52} variant="solid" />}
            <div style={{ padding: "6px 12px", borderRadius: 10, background: "rgba(255,255,255,0.9)", fontFamily: "Inter, system-ui, sans-serif", fontSize: 18, fontWeight: 650, color: "#1D1F24", whiteSpace: "nowrap", boxShadow: "0 6px 18px rgba(10,30,50,0.18)" }}>{l.txt}</div>
          </div>
        </foreignObject>
      </g>
    );
  });

  return (
    <svg width={w} height={h} style={{ display: "block" }}>
      <defs>
        <linearGradient id="emb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={rgb(SKY_T)} /><stop offset="100%" stopColor={rgb(SKY_B)} /></linearGradient>
        <radialGradient id="emb-sun" cx="22%" cy="8%" r="55%"><stop offset="0%" stopColor="#fff" stopOpacity={0.55 * day} /><stop offset="100%" stopColor="#fff" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={w} height={h} fill="url(#emb-sky)" />
      <g>{grid}</g>
      <g>{water}</g>
      {shadow}
      <g>{foam}</g>
      <g>{boatEls}</g>
      <g>{wireEls}</g>
      <g>{flowEls}</g>
      {(flow[3] ?? 0) > 0.01 && <circle cx={busP.x} cy={busP.y} r={7} fill="#fff" stroke="#1D1F24" strokeWidth={2} opacity={cl01(flow[0] * 2)} />}
      <g>{labEls}</g>
      <rect width={w} height={h} fill="url(#emb-sun)" />
    </svg>
  );
};
