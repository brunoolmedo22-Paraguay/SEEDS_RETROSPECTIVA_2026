// Slides finais — sistema híbrido aprovado:
//   A "Luz"       → títulos grandes (capa, abertura do SEEDS, encerramento)
//   C "Widgets"   → muito conteúdo e aplicativos (objetivos, código, ModelLab, Energy Multimodel, MILP–MPC, SEEDS, resultados)
//   B "Editorial" → imagem + texto (fundamentação, ENCOM, CIM, TCC, perspectivas)
import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BarChart3, FileText, Gauge, LayoutGrid, ListOrdered, Archive, Play, SlidersHorizontal, Network, LucideIcon,
} from "lucide-react";
import { DIR, Tokens } from "../design/tokens";
import { sp, enter, prog } from "../design/motion";
import { Overline, Label } from "../design/Type";
import { Words } from "./motion2";

export const TA = DIR.A, TB = DIR.B, TC = DIR.C;
export const M = 120; // margem lateral comum aos três papéis

export const useE = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return { f, fps, e: (d: number, cfg: "gentle" | "smooth" | "snappy" = "gentle") => sp(f, fps, d, cfg) };
};

/** Bloco (widget) do papel C — entrada por escala + desfoque, como widgets do iOS. */
export const Widget: React.FC<{
  x: number; y: number; w: number; h: number; d?: number; bg?: string; pad?: number; r?: number; children?: React.ReactNode; style?: React.CSSProperties; dashed?: boolean;
}> = ({ x, y, w, h, d = 0, bg = "#fff", pad = 36, r, children, style, dashed }) => {
  const { e } = useE();
  const k = e(d);
  const solid = bg === "#fff";
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r ?? TC.radius.l, background: bg, padding: pad, boxSizing: "border-box", overflow: "hidden",
      boxShadow: dashed ? undefined : solid ? TC.shadow.s : `0 14px 44px ${bg}50`, border: dashed ? `2px dashed #C3C8D2` : solid ? `1px solid ${TC.hair}` : undefined,
      opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * 28}px) scale(${0.94 + 0.06 * k})`, filter: k < 1 ? `blur(${(1 - k) * 8}px)` : undefined, ...style,
    }}>{children}</div>
  );
};

/** Cabeçalho de capítulo do papel C (número + capítulo, título em Plus Jakarta). */
export const HeadC: React.FC<{ n: string; cap: string; title: string; sub?: string; y?: number; d?: number; o?: number }> = ({ n, cap, title, sub, y = 70, d = 0, o = 1 }) => {
  const { e } = useE();
  return (
    <div style={{ position: "absolute", left: M, top: y, right: M, opacity: o }}>
      <Overline t={TC} color={TC.accent} style={enter(e(d))}>{n} · {cap}</Overline>
      <div style={{ display: "flex", alignItems: "baseline", gap: 24, marginTop: 10 }}>
        <div style={{ fontFamily: TC.font.display, fontSize: 52, fontWeight: 780, letterSpacing: "-0.035em", color: TC.ink, whiteSpace: "nowrap" }}><Words text={title} d={d + 2} st={2} hl={TC.accent} /></div>
        {sub && <div style={{ fontFamily: TC.font.text, fontSize: 23, color: TC.ink2, letterSpacing: "-0.01em", ...enter(e(d + 10), 14, 6) }}>{sub}</div>}
      </div>
    </div>
  );
};

/** Filete vertical do papel B (assinatura editorial). */
export const RuleB: React.FC<{ x: number; y: number; h: number; d?: number; color?: string; w?: number }> = ({ x, y, h, d = 2, color = TB.accent, w = 6 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h * prog(f, d, d + 30), background: color, borderRadius: w }} />;
};

/** Nota de fonte/natureza do dado (sempre presente quando há números ou curvas). */
// Retirada a pedido do responsável (revisão v4): o filme não exibe notas de fonte no rodapé.
// A natureza de cada dado (simulação, ilustração, fonte) continua documentada em docs/FILME.md.
export const Fonte: React.FC<{ t: Tokens; children: React.ReactNode; style?: React.CSSProperties; right?: boolean }> = () => null;

/* ------------------------------------------------------------------ Janela do SEEDS (reconstrução vetorial) */
// Coerente com a aplicação real: fundo cinza-claro, trilho lateral de ícones com item ativo em pílula preta,
// cabeçalho com a marca e a microrrede aberta. Mostra apenas o nome público "SEEDS".
const RAIL: LucideIcon[] = [LayoutGrid, Network, FileText, SlidersHorizontal, Gauge, ListOrdered, Archive, Play, BarChart3, FileText];
export type RailId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export const SeedsWindow: React.FC<{
  w: number; h: number; rail: RailId; microrrede?: string; sub?: string; children?: React.ReactNode; style?: React.CSSProperties;
}> = ({ w, h, rail, microrrede, sub, children, style }) => {
  const t = TC;
  return (
    <div style={{ width: w, height: h, borderRadius: 34, background: "#F4F4F2", position: "relative", overflow: "hidden", boxShadow: `${t.shadow.l}, 0 0 0 1px rgba(0,0,0,0.06)`, ...style }}>
      {/* barra de título */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 46, display: "flex", alignItems: "center", padding: "0 20px", background: "#ECECEA", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c, marginRight: 8 }} />)}
      </div>
      {/* trilho */}
      <div style={{ position: "absolute", left: 0, top: 46, bottom: 0, width: 76, borderRight: "1px solid rgba(0,0,0,0.07)", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 26, gap: 10 }}>
        {RAIL.map((I, i) => (
          <React.Fragment key={i}>
            {(i === 1 || i === 7 || i === 9) && <div style={{ width: 26, height: 1.5, background: "rgba(0,0,0,0.1)", margin: "6px 0" }} />}
            <div style={{ width: 46, height: 46, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", background: i === rail ? "#1A1A1A" : "transparent" }}>
              <I size={21} color={i === rail ? "#fff" : "#5E636B"} strokeWidth={1.9} />
            </div>
          </React.Fragment>
        ))}
      </div>
      {/* cabeçalho do app */}
      <div style={{ position: "absolute", left: 76, right: 0, top: 46, height: 82, display: "flex", alignItems: "center", padding: "0 36px", gap: 14, borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        <Img src={staticFile("img/seeds/emblema.png")} style={{ height: 34 }} />
        <div style={{ fontFamily: t.font.text, fontSize: 22, fontWeight: 700, letterSpacing: "-0.01em", color: "#111" }}>SEEDS</div>
        <div style={{ flex: 1 }} />
        {microrrede && (
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 16px 8px 9px", borderRadius: 14, border: "1px solid rgba(0,0,0,0.1)", background: "#fff" }}>
            <div style={{ width: 34, height: 34, borderRadius: 17, background: "#1F2A44", color: "#fff", fontFamily: t.font.text, fontSize: 14, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {microrrede.split(/\s+/).filter((s) => /^[A-Za-zÀ-ú]/.test(s)).slice(0, 2).map((s) => s[0]).join("").toUpperCase()}
            </div>
            <div>
              <div style={{ fontFamily: t.font.text, fontSize: 16, fontWeight: 650, color: "#111", whiteSpace: "nowrap" }}>{microrrede}</div>
              {sub && <div style={{ fontFamily: t.font.mono, fontSize: 12, color: "#6B7079", marginTop: 1 }}>{sub}</div>}
            </div>
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 7, fontFamily: t.font.text, fontSize: 15, color: "#2E8B4E", marginLeft: 12 }}>
          <div style={{ width: 8, height: 8, borderRadius: 4, background: "#2E9E57" }} />Salvo
        </div>
      </div>
      <div style={{ position: "absolute", left: 76, right: 0, top: 128, bottom: 0 }}>{children}</div>
    </div>
  );
};

/** Abas sublinhadas do SEEDS (Operação, Decisão, …). */
export const SeedsTabs: React.FC<{ items: string[]; active: number; size?: number }> = ({ items, active, size = 17 }) => (
  <div style={{ display: "inline-flex", padding: 4, borderRadius: 12, background: "rgba(0,0,0,0.055)", gap: 2 }}>
    {items.map((it, i) => (
      <div key={it} style={{ padding: `${size * 0.42}px ${size * 0.95}px`, borderRadius: 9, fontFamily: TC.font.text, fontSize: size, fontWeight: i === active ? 650 : 500, color: i === active ? "#111" : "#5A5F68", background: i === active ? "#fff" : "transparent", boxShadow: i === active ? "0 1px 3px rgba(0,0,0,0.1)" : undefined, whiteSpace: "nowrap" }}>{it}</div>
    ))}
  </div>
);

/** Selo de estado (bolinha + texto), como na barra de rodapé das rodadas. */
export const Selo: React.FC<{ c: string; children: React.ReactNode; hollow?: boolean; size?: number }> = ({ c, children, hollow, size = 15 }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: TC.font.text, fontSize: size, color: "#3E434B", whiteSpace: "nowrap" }}>
    <div style={{ width: 9, height: 9, borderRadius: 5, background: hollow ? "transparent" : c, border: `1.8px solid ${c}`, boxSizing: "border-box" }} />{children}
  </div>
);

export const fmtBR = (v: number, d = 2) => v.toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });
