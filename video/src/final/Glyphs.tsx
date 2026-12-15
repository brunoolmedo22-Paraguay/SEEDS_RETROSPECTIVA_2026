import React from "react";

/**
 * Curvas QUALITATIVAS de comportamento típico por tecnologia (sem escala, sem dados).
 * Usadas só como ilustração (fundamentação e código ilustrativo), sempre rotuladas como tal.
 */
export type Tech = "pv" | "bat" | "wind" | "h2" | "therm";
const N = 48;
const fx: Record<Tech, (x: number) => number> = {
  // FV: curva I–V com joelho
  pv: (x) => 0.92 - 0.06 * x - 0.8 * Math.pow(x, 14),
  // bateria: descarga com patamar
  bat: (x) => 0.9 - 0.12 * x - 0.06 * Math.exp(-x * 30) - 0.55 * Math.pow(x, 12),
  // eólica: curva de potência (corte inferior, subida cúbica, nominal)
  wind: (x) => (x < 0.16 ? 0.06 : x > 0.62 ? 0.9 : 0.06 + 0.84 * Math.pow((x - 0.16) / 0.46, 2.4)),
  // PEMFC: polarização (ativação, ôhmica, concentração)
  h2: (x) => 0.95 - (0.2 * Math.log(1 + 60 * x)) / Math.log(61) - 0.28 * x - 0.3 * Math.pow(x, 9),
  // térmica: degrau de programa
  therm: (x) => (x < 0.25 ? 0.35 : x < 0.55 ? 0.8 : x < 0.8 ? 0.6 : 0.4),
};

export const Glyph: React.FC<{ tech: Tech; w: number; h: number; color: string; sw?: number; axes?: string; reveal?: number; area?: boolean }> = ({ tech, w, h, color, sw = 3, axes, reveal = 1, area }) => {
  const p = 4;
  const pts = Array.from({ length: N }, (_, i) => {
    const x = i / (N - 1);
    const y = Math.max(0.02, Math.min(0.98, fx[tech](x)));
    return [p + x * (w - 2 * p), p + (1 - y) * (h - 2 * p)] as [number, number];
  });
  const d = (tech === "therm"
    ? "M" + pts.map((q, i) => (i ? `H${q[0]} V${q[1]}` : `${q[0]},${q[1]}`)).join(" ")
    : "M" + pts.map((q) => q.join(",")).join(" L"));
  const id = `gl-${tech}-${w}-${h}`;
  return (
    <svg width={w} height={h} style={{ display: "block", overflow: "visible" }}>
      <defs>
        <clipPath id={id}><rect x={0} y={-10} width={w * reveal} height={h + 20} /></clipPath>
        <linearGradient id={`${id}-g`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={color} stopOpacity={0.2} /><stop offset="1" stopColor={color} stopOpacity={0} /></linearGradient>
      </defs>
      {axes && <path d={`M${p},${p} V${h - p} H${w - p}`} fill="none" stroke={axes} strokeWidth={1.5} />}
      <g clipPath={`url(#${id})`}>
        {area && <path d={`${d} L${w - p},${h - p} L${p},${h - p} Z`} fill={`url(#${id}-g)`} />}
        <path d={d} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
};
