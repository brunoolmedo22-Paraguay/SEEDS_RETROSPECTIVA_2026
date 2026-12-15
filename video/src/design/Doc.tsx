import React from "react";
import { Img, staticFile } from "remotion";
import { Tokens } from "./tokens";

/** Página de documento real (imagem renderizada do PDF) como papel físico: borda fina, sombra natural em camadas. */
export const Paper: React.FC<{ src: string; w: number; ratio?: number; rot?: number; style?: React.CSSProperties; stack?: number; elev?: number }> = ({ src, w, ratio = 1.4142, rot = 0, style, stack = 0, elev = 1 }) => {
  const h = w * ratio;
  const sh = `0 1px 1px rgba(0,0,0,0.06), 0 ${6 * elev}px ${18 * elev}px rgba(20,24,32,0.10), 0 ${28 * elev}px ${70 * elev}px rgba(20,24,32,0.14)`;
  return (
    <div style={{ position: "relative", width: w, height: h, transform: `rotate(${rot}deg)`, ...style }}>
      {Array.from({ length: stack }).map((_, i) => (
        <div key={i} style={{ position: "absolute", inset: 0, background: "#fff", borderRadius: 3, transform: `translate(${(i + 1) * 10}px, ${(i + 1) * 8}px) rotate(${(i + 1) * 1.2}deg)`, boxShadow: sh, opacity: 0.9 - i * 0.2 }} />
      ))}
      <div style={{ position: "absolute", inset: 0, background: "#fff", borderRadius: 3, overflow: "hidden", boxShadow: sh, outline: "1px solid rgba(0,0,0,0.05)" }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
      </div>
    </div>
  );
};

/** Página vetorial esquemática (quando a página real não pode ser usada): título real + colunas de texto como linhas. */
export const VectorPage: React.FC<{ t: Tokens; w: number; kicker?: string; title: string; authors?: string; children?: React.ReactNode; lines?: number; style?: React.CSSProperties }> = ({ t, w, kicker, title, authors, children, lines = 14, style }) => {
  const h = w * 1.4142, s = w / 600;
  const col = (n: number, off: number) => Array.from({ length: n }).map((_, i) => (
    <div key={i} style={{ height: 5 * s, borderRadius: 3, background: "#E7E8EB", marginBottom: 10 * s, width: `${i % 5 === 4 ? 62 : 100 - ((i * 7 + off) % 9)}%` }} />
  ));
  return (
    <div style={{ width: w, height: h, background: "#fff", borderRadius: 3, padding: `${54 * s}px ${50 * s}px`, boxSizing: "border-box", position: "relative",
      boxShadow: "0 1px 1px rgba(0,0,0,0.06), 0 6px 18px rgba(20,24,32,0.10), 0 28px 70px rgba(20,24,32,0.14)", ...style }}>
      {kicker && <div style={{ fontFamily: t.font.text, fontSize: 11 * s, letterSpacing: "0.12em", textTransform: "uppercase", color: t.ink3, textAlign: "center", marginBottom: 14 * s }}>{kicker}</div>}
      <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 19 * s, fontWeight: 700, lineHeight: 1.3, textAlign: "center", color: "#111", padding: `0 ${18 * s}px` }}>{title}</div>
      {authors && <div style={{ fontFamily: "Georgia, serif", fontSize: 11.5 * s, textAlign: "center", color: "#444", marginTop: 12 * s, lineHeight: 1.4 }}>{authors}</div>}
      <div style={{ display: "flex", gap: 26 * s, marginTop: 30 * s }}>
        <div style={{ flex: 1 }}>{col(lines, 0)}</div>
        <div style={{ flex: 1 }}>{col(lines, 3)}</div>
      </div>
      {children}
    </div>
  );
};
