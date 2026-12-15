import React from "react";
import { Tokens } from "./tokens";

/**
 * Janela de software estilo macOS: cantos generosos, barra de título integrada, semáforo,
 * barra lateral translúcida opcional (material só na camada funcional), sombra em camadas.
 * inactive: janela "mais distante" (sombra menor, semáforo cinza), como no macOS.
 */
export const Window: React.FC<{
  t: Tokens; w: number; h: number; title?: string; sidebar?: React.ReactNode; sidebarW?: number;
  toolbar?: React.ReactNode; children?: React.ReactNode; style?: React.CSSProperties; inactive?: boolean; flat?: boolean; r?: number;
}> = ({ t, w, h, title, sidebar, sidebarW = 280, toolbar, children, style, inactive, flat, r }) => {
  const R = r ?? Math.max(t.radius.l, 22);
  const tb = 60;
  return (
    <div style={{
      width: w, height: h, borderRadius: R, background: "#FFFFFF", position: "relative", overflow: "hidden",
      boxShadow: flat ? t.shadow.m : inactive ? t.shadow.m : `${t.shadow.l}, 0 0 0 1px rgba(0,0,0,0.06)`,
      border: flat ? `1px solid ${t.hair}` : undefined, ...style,
    }}>
      {sidebar && (
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: sidebarW, background: "rgba(244,245,248,0.86)", backdropFilter: "blur(30px) saturate(180%)", borderRight: "1px solid rgba(0,0,0,0.06)" }}>
          <div style={{ position: "absolute", top: tb, left: 0, right: 0, bottom: 0 }}>{sidebar}</div>
        </div>
      )}
      <Lights x={22} y={tb / 2} gray={inactive} />
      <div style={{ position: "absolute", left: sidebar ? sidebarW : 0, right: 0, top: 0, height: tb, display: "flex", alignItems: "center", padding: "0 28px", gap: 16, borderBottom: "1px solid rgba(0,0,0,0.055)" }}>
        {title && <div style={{ fontFamily: t.font.text, fontSize: 17, fontWeight: 600, color: t.ink, letterSpacing: "-0.01em", marginLeft: sidebar ? 0 : 84 }}>{title}</div>}
        <div style={{ flex: 1 }} />
        {toolbar}
      </div>
      <div style={{ position: "absolute", left: sidebar ? sidebarW : 0, right: 0, top: tb, bottom: 0 }}>{children}</div>
    </div>
  );
};

export const Lights: React.FC<{ x: number; y: number; gray?: boolean }> = ({ x, y, gray }) => (
  <div style={{ position: "absolute", left: x, top: y - 7, display: "flex", gap: 9, zIndex: 3 }}>
    {(gray ? ["#D9DADC", "#D9DADC", "#D9DADC"] : ["#FF5F57", "#FEBC2E", "#28C840"]).map((c, i) => (
      <div key={i} style={{ width: 14, height: 14, borderRadius: 7, background: c, boxShadow: "inset 0 0 0 0.5px rgba(0,0,0,0.12)" }} />
    ))}
  </div>
);

/** Controle segmentado (iOS/macOS). */
export const Segmented: React.FC<{ t: Tokens; items: string[]; active: number; size?: number }> = ({ t, items, active, size = 15 }) => (
  <div style={{ display: "flex", padding: 3, borderRadius: 10, background: "rgba(118,118,128,0.12)", gap: 2 }}>
    {items.map((it, i) => (
      <div key={it} style={{
        padding: `${size * 0.42}px ${size * 1.05}px`, borderRadius: 8, fontFamily: t.font.text, fontSize: size, fontWeight: i === active ? 600 : 500,
        color: i === active ? t.ink : t.ink2, background: i === active ? "#fff" : "transparent", whiteSpace: "nowrap",
        boxShadow: i === active ? "0 1px 3px rgba(0,0,0,0.10), 0 0 0 0.5px rgba(0,0,0,0.04)" : undefined,
      }}>{it}</div>
    ))}
  </div>
);

/** Cursor do macOS (seta), vetorial. */
export const Cursor: React.FC<{ x: number; y: number; scale?: number; press?: number }> = ({ x, y, scale = 1, press = 0 }) => (
  <svg width={28 * scale} height={40 * scale} viewBox="0 0 28 40" style={{ position: "absolute", left: x, top: y, zIndex: 50, transform: `scale(${1 - press * 0.12})`, transformOrigin: "top left", filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.25))" }}>
    <path d="M2 2 L2 30 L9 23.5 L13.5 34 L18 32 L13.6 21.8 L23 21.8 Z" fill="#111" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);
