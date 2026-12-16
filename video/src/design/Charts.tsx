import React from "react";
import { Tokens } from "./tokens";

export type Serie = { y: (number | null)[]; x?: number[]; color: string; width?: number; dash?: string; area?: boolean; step?: boolean; smooth?: boolean; label?: string };
type Tick = { v: number; label: string };

const pathOf = (pts: [number, number][], smooth?: boolean, step?: boolean) => {
  if (!pts.length) return "";
  if (step) {
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) d += ` H${pts[i][0]} V${pts[i][1]}`;
    return d;
  }
  if (!smooth || pts.length < 3) return "M" + pts.map((p) => p.join(",")).join(" L");
  // Catmull–Rom → Bézier (passa exatamente pelos pontos; só para curvas de modelo já suaves)
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
};

/**
 * Gráfico de linhas progressivo. `reveal` (0–1) abre o traçado da esquerda para a direita por máscara
 * (os dados nunca são alterados). Valores null interrompem a linha (sem preencher lacunas).
 */
export const LineChart: React.FC<{
  t: Tokens; w: number; h: number; series: Serie[]; xd: [number, number]; yd: [number, number];
  xt?: Tick[]; yt?: Tick[]; reveal?: number; pad?: { l: number; r: number; t: number; b: number }; yLabel?: string; font?: number;
  head?: boolean; axes?: boolean; bands?: { y0: number; y1: number; color: string }[]; refs?: { y: number; color: string; label?: string; dash?: string }[]; id: string;
}> = ({ t, w, h, series, xd, yd, xt = [], yt = [], reveal = 1, pad = { l: 64, r: 16, t: 12, b: 40 }, yLabel, font = 15, head = true, axes = false, bands = [], refs = [], id }) => {
  const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
  const sx = (v: number) => pad.l + ((v - xd[0]) / (xd[1] - xd[0])) * pw;
  const sy = (v: number) => pad.t + (1 - (v - yd[0]) / (yd[1] - yd[0])) * ph;
  const cut = pad.l + pw * reveal;
  return (
    <svg width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <defs>
        <clipPath id={`clip-${id}`}><rect x={0} y={0} width={cut} height={h} /></clipPath>
        {series.filter((s) => s.area).map((s, i) => (
          <linearGradient key={i} id={`g-${id}-${i}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={s.color} stopOpacity={0.22} /><stop offset="1" stopColor={s.color} stopOpacity={0} />
          </linearGradient>
        ))}
      </defs>
      {axes && <path d={`M${pad.l},${pad.t} V${pad.t + ph} H${pad.l + pw}`} fill="none" stroke={t.ink3} strokeWidth={1.5} />}
      {bands.map((b, i) => <rect key={i} x={pad.l} width={pw} y={sy(b.y1)} height={sy(b.y0) - sy(b.y1)} fill={b.color} />)}
      {yt.map((tk) => (
        <g key={tk.v}>
          <line x1={pad.l} x2={pad.l + pw} y1={sy(tk.v)} y2={sy(tk.v)} stroke={t.hair} strokeWidth={1} />
          <text x={pad.l - 12} y={sy(tk.v) + font * 0.35} textAnchor="end" fontFamily={t.font.text} fontSize={font} fill={t.ink3} style={{ fontVariantNumeric: "tabular-nums" }}>{tk.label}</text>
        </g>
      ))}
      {xt.map((tk) => (
        <text key={tk.v} x={sx(tk.v)} y={pad.t + ph + font * 1.9} textAnchor="middle" fontFamily={t.font.text} fontSize={font} fill={t.ink3} style={{ fontVariantNumeric: "tabular-nums" }}>{tk.label}</text>
      ))}
      {yLabel && <text x={pad.l} y={pad.t - 2} fontFamily={t.font.text} fontSize={font} fill={t.ink3} />}
      {refs.map((r, i) => (
        <g key={i}>
          <line x1={pad.l} x2={pad.l + pw} y1={sy(r.y)} y2={sy(r.y)} stroke={r.color} strokeWidth={1.6} strokeDasharray={r.dash ?? "6 6"} />
          {r.label && <text x={pad.l + pw} y={sy(r.y) - 8} textAnchor="end" fontFamily={t.font.text} fontSize={font * 0.92} fontWeight={600} fill={r.color}>{r.label}</text>}
        </g>
      ))}
      <g clipPath={`url(#clip-${id})`}>
        {series.map((s, i) => {
          const xs = s.x ?? s.y.map((_, k) => xd[0] + (k * (xd[1] - xd[0])) / Math.max(1, s.y.length - 1));
          // segmentos contínuos (null quebra a linha)
          const segs: [number, number][][] = [[]];
          s.y.forEach((v, k) => { if (v == null) { if (segs[segs.length - 1].length) segs.push([]); } else segs[segs.length - 1].push([sx(xs[k]), sy(v)]); });
          return segs.filter((g) => g.length).map((g, j) => {
            const d = pathOf(g, s.smooth, s.step);
            return (
              <g key={`${i}-${j}`}>
                {s.area && <path d={`${d} L${g[g.length - 1][0]},${pad.t + ph} L${g[0][0]},${pad.t + ph} Z`} fill={`url(#g-${id}-${series.filter((q) => q.area).indexOf(s)})`} />}
                <path d={d} fill="none" stroke={s.color} strokeWidth={s.width ?? 3} strokeDasharray={s.dash} strokeLinejoin="round" strokeLinecap="round" />
              </g>
            );
          });
        })}
      </g>
      {head && reveal > 0.01 && reveal < 0.995 && series.map((s, i) => {
        const xs = s.x ?? s.y.map((_, k) => xd[0] + (k * (xd[1] - xd[0])) / Math.max(1, s.y.length - 1));
        const xv = xd[0] + reveal * (xd[1] - xd[0]);
        let k = xs.findIndex((x) => x >= xv); if (k <= 0) k = 1;
        const a = s.y[k - 1], b = s.y[k]; if (a == null || b == null) return null;
        const u = (xv - xs[k - 1]) / (xs[k] - xs[k - 1]);
        const yv = s.step ? a : a + (b - a) * u;
        return <circle key={i} cx={cut} cy={sy(yv)} r={6} fill="#fff" stroke={s.color} strokeWidth={3} />;
      })}
    </svg>
  );
};

/** Barras verticais progressivas (crescem a partir da base). */
export const Bars: React.FC<{ t: Tokens; w: number; h: number; values: number[]; colors: string[]; labels?: string[]; max: number; grow?: number[]; gap?: number; r?: number; font?: number; valueLabels?: string[] }> = ({ t, w, h, values, colors, labels, max, grow, gap = 0.36, r = 10, font = 16, valueLabels }) => {
  const n = values.length, bw = w / (n + (n + 1) * gap) , g = bw * gap;
  const lb = labels ? font * 2.2 : 0, ph = h - lb - (valueLabels ? font * 1.8 : 0);
  return (
    <svg width={w} height={h} style={{ overflow: "visible", display: "block" }}>
      <line x1={0} x2={w} y1={h - lb} y2={h - lb} stroke={t.hair} strokeWidth={1.5} />
      {values.map((v, i) => {
        const k = grow ? grow[i] : 1, bh = (v / max) * ph * k, x = g + i * (bw + g);
        return (
          <g key={i}>
            <rect x={x} y={h - lb - bh} width={bw} height={bh} rx={Math.min(r, bw / 2)} fill={colors[i % colors.length]} />
            <rect x={x} y={h - lb - Math.min(bh, r)} width={bw} height={Math.min(bh, r)} fill={colors[i % colors.length]} />
            {valueLabels && <text x={x + bw / 2} y={h - lb - bh - font * 0.6} textAnchor="middle" fontFamily={t.font.text} fontSize={font} fontWeight={650} fill={t.ink} opacity={k} style={{ fontVariantNumeric: "tabular-nums" }}>{valueLabels[i]}</text>}
            {labels && <text x={x + bw / 2} y={h - lb + font * 1.5} textAnchor="middle" fontFamily={t.font.text} fontSize={font} fontWeight={550} fill={t.ink2}>{labels[i]}</text>}
          </g>
        );
      })}
    </svg>
  );
};

export const Legend: React.FC<{ t: Tokens; items: { color: string; label: string; dash?: boolean }[]; size?: number; gap?: number; style?: React.CSSProperties }> = ({ t, items, size = 15, gap = 22, style }) => (
  <div style={{ display: "flex", gap, alignItems: "center", flexWrap: "wrap", ...style }}>
    {items.map((it) => (
      <div key={it.label} style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: t.font.text, fontSize: size, fontWeight: 520, color: t.ink2, whiteSpace: "nowrap" }}>
        <div style={{ width: 18, height: 0, borderTop: `3px ${it.dash ? "dashed" : "solid"} ${it.color}`, borderRadius: 2 }} />
        {it.label}
      </div>
    ))}
  </div>
);
