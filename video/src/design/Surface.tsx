import React from "react";
import { Tokens } from "./tokens";

type P = { t: Tokens; style?: React.CSSProperties; children?: React.ReactNode; r?: number; elev?: "s" | "m" | "l" | "none" };

/** Superfície sólida de conteúdo (material padrão). */
export const Card: React.FC<P & { bg?: string }> = ({ t, style, children, r, elev = "m", bg }) => (
  <div style={{ background: bg ?? t.surface, borderRadius: r ?? t.radius.l, boxShadow: elev === "none" ? undefined : t.shadow[elev], border: `1px solid ${t.hair}`, position: "relative", overflow: "hidden", ...style }}>{children}</div>
);

/** Material translúcido — só na camada funcional (barras laterais, controles), como no HIG. */
export const Glass: React.FC<P & { thick?: boolean }> = ({ t, style, children, r, elev = "m", thick }) => (
  <div style={{
    background: thick ? "rgba(255,255,255,0.78)" : t.glass,
    backdropFilter: "blur(28px) saturate(180%)", WebkitBackdropFilter: "blur(28px) saturate(180%)",
    borderRadius: r ?? t.radius.l, boxShadow: elev === "none" ? undefined : `${t.shadow[elev]}, inset 0 1px 0 rgba(255,255,255,0.8)`,
    border: "1px solid rgba(255,255,255,0.65)", position: "relative", overflow: "hidden", ...style,
  }}>{children}</div>
);

/** Pílula / chip. */
export const Pill: React.FC<{ t: Tokens; children: React.ReactNode; bg?: string; color?: string; style?: React.CSSProperties; size?: number }> = ({ t, children, bg, color, style, size = 20 }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: `${size * 0.5}px ${size * 0.95}px`, borderRadius: 999, background: bg ?? t.surface2, color: color ?? t.ink, fontFamily: t.font.text, fontSize: size, fontWeight: 560, letterSpacing: "-0.01em", whiteSpace: "nowrap", ...style }}>{children}</div>
);
