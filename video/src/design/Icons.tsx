import React from "react";
import { BatteryMedium, Flame, LucideIcon, Sun, UtilityPole, Wind, Home } from "lucide-react";
import { RES, ResId } from "./tokens";

/** Glifo H₂ (vetorial, mesma espessura de traço do conjunto lucide). */
const H2Glyph: React.FC<{ size: number; color: string; strokeWidth?: number }> = ({ size, color, strokeWidth = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 5v12M4 11h8M12 5v12" />
    <path d="M15.5 15.2c0-1.1.9-1.9 2-1.9s2 .8 2 1.8c0 .8-.5 1.3-1.2 1.9L15.5 19.5h4" />
  </svg>
);

const MAP: Partial<Record<ResId, LucideIcon>> = { pv: Sun, wind: Wind, bat: BatteryMedium, therm: Flame, grid: UtilityPole, load: Home };

export const ResGlyph: React.FC<{ id: ResId; size: number; color?: string; strokeWidth?: number }> = ({ id, size, color, strokeWidth = 2 }) => {
  const c = color ?? RES[id].cor;
  if (id === "h2") return <H2Glyph size={size} color={c} strokeWidth={strokeWidth} />;
  const I = MAP[id] ?? Sun;
  return <I size={size} color={c} strokeWidth={strokeWidth} />;
};

/**
 * Ícone de recurso em placa arredondada (squircle aproximado).
 * tint: fundo suave + traço colorido; solid: gradiente suave do recurso + traço branco (como ícones de app do iOS).
 */
export const ResIcon: React.FC<{ id: ResId; size?: number; variant?: "tint" | "solid" | "plain"; style?: React.CSSProperties }> = ({ id, size = 56, variant = "tint", style }) => {
  const r = RES[id];
  const bg = variant === "solid" ? `linear-gradient(160deg, ${lighten(r.cor, 0.18)}, ${r.cor})` : variant === "tint" ? r.soft : "transparent";
  return (
    <div style={{ width: size, height: size, borderRadius: size * 0.28, background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      boxShadow: variant === "solid" ? `0 1px 2px rgba(0,0,0,0.08), 0 6px 16px ${r.cor}33, inset 0 1px 0 rgba(255,255,255,0.35)` : undefined, ...style }}>
      <ResGlyph id={id} size={size * 0.52} color={variant === "solid" ? "#fff" : r.cor} strokeWidth={variant === "solid" ? 2.2 : 2} />
    </div>
  );
};

/** Ícone genérico (lucide) em placa neutra. */
export const Tile: React.FC<{ icon: LucideIcon; size?: number; color?: string; bg?: string; style?: React.CSSProperties }> = ({ icon: I, size = 56, color = "#1D1D1F", bg = "#F2F3F5", style }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.28, background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, ...style }}>
    <I size={size * 0.5} color={color} strokeWidth={2} />
  </div>
);

function lighten(hex: string, k: number) {
  const n = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return "#" + n.map((v) => Math.round(v + (255 - v) * k).toString(16).padStart(2, "0")).join("");
}
