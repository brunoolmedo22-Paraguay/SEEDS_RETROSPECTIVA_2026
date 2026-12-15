import React from "react";
import { Tokens } from "./tokens";

type P = { t: Tokens; style?: React.CSSProperties; children: React.ReactNode };

/** Sobrelinha: caixa-alta pequena com espaçamento — uma por cena, nunca em excesso. */
export const Overline: React.FC<P & { color?: string }> = ({ t, style, children, color }) => (
  <div style={{ fontFamily: t.font.text, fontSize: 17, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: color ?? t.ink2, ...style }}>{children}</div>
);

export const Display: React.FC<P & { size?: number }> = ({ t, style, children, size = 120 }) => (
  <div style={{ fontFamily: t.font.display, fontSize: size, fontWeight: t.display.weight, letterSpacing: t.display.tracking, lineHeight: 1.02, color: t.ink, fontVariationSettings: t.id === "A" ? '"opsz" 32' : undefined, ...style }}>{children}</div>
);

export const Title: React.FC<P & { size?: number; weight?: number }> = ({ t, style, children, size = 56, weight }) => (
  <div style={{ fontFamily: t.font.display, fontSize: size, fontWeight: weight ?? Math.min(t.display.weight, 700), letterSpacing: "-0.025em", lineHeight: 1.1, color: t.ink, ...style }}>{children}</div>
);

export const Body: React.FC<P & { size?: number; weight?: number }> = ({ t, style, children, size = 26, weight = 450 }) => (
  <div style={{ fontFamily: t.font.text, fontSize: size, fontWeight: weight, letterSpacing: "-0.01em", lineHeight: 1.4, color: t.ink2, ...style }}>{children}</div>
);

/** Rótulo de interface (dentro de janelas). */
export const Label: React.FC<P & { size?: number; weight?: number; color?: string }> = ({ t, style, children, size = 15, weight = 500, color }) => (
  <div style={{ fontFamily: t.font.text, fontSize: size, fontWeight: weight, letterSpacing: "-0.005em", lineHeight: 1.3, color: color ?? t.ink2, ...style }}>{children}</div>
);

export const Hair: React.FC<{ t: Tokens; w?: number | string; style?: React.CSSProperties }> = ({ t, w = "100%", style }) => (
  <div style={{ width: w, height: 1.5, background: t.hair, ...style }} />
);
