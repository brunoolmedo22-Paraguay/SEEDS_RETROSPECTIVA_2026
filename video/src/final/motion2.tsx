// Movimento v2 (revisão do filme): texto revelado palavra por palavra com máscara, cartões que crescem no centro
// e encolhem até o lugar definitivo, e a cena de "nexo" — a frase-ponte que guia o espectador entre os blocos.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Stage } from "../design/Stage";
import { Overline } from "../design/Type";
import { sp, mix } from "../design/motion";
import { TA, useE } from "./kit";

/** Gradiente das fontes de energia (FV → H₂ → eólica → bateria). */
export const GRAD = "linear-gradient(100deg, #E89B0C 0%, #E2632A 22%, #0E9E8E 50%, #1E8FD6 74%, #7C4DDB 100%)";
export const gradText = (g: string = GRAD): React.CSSProperties => ({ backgroundImage: g, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" });

/**
 * Texto revelado palavra por palavra: cada palavra sobe por trás de uma máscara, com desfoque → nítido.
 * Trechos entre *asteriscos* recebem destaque (cor ou gradiente). `out` = frame de saída (as palavras sobem e somem).
 */
export const Words: React.FC<{
  text: string; d?: number; st?: number; style?: React.CSSProperties; hl?: string; out?: number; cfg?: "gentle" | "smooth" | "snappy"; hlWeight?: number;
}> = ({ text, d = 0, st = 2.4, style, hl = GRAD, out, cfg = "smooth", hlWeight }) => {
  const { f, fps } = useE();
  let on = false;
  const toks = text.split(" ").filter(Boolean).map((w) => {
    let s = w; let h = on;
    if (s.startsWith("*")) { s = s.slice(1); h = true; on = true; }
    if (s.endsWith("*") || s.endsWith("*,") || s.endsWith("*.") || s.endsWith("*:")) {
      const tail = s.endsWith("*") ? "" : s.slice(-1);
      s = s.slice(0, s.length - (tail ? 2 : 1)) + tail; on = false;
    }
    return { s, h, run: 0, idx: 0 };
  });
  // posição de cada palavra dentro do seu trecho destacado → o gradiente continua de uma palavra para a outra
  for (let i = 0; i < toks.length; i++) {
    if (!toks[i].h || (i > 0 && toks[i - 1].h)) continue;
    let j = i; while (j < toks.length && toks[j].h) j++;
    for (let q = i; q < j; q++) { toks[q].run = j - i; toks[q].idx = q - i; }
  }
  return (
    <span style={style}>
      {toks.map((w, i) => {
        const k = sp(f, fps, d + i * st, cfg);
        const ko = out !== undefined ? sp(f, fps, out + i * 1.1, "smooth") : 0;
        const hs: React.CSSProperties = w.h ? (hl.startsWith("linear")
          ? { ...gradText(hl), backgroundSize: `${w.run * 100}% 100%`, backgroundPosition: w.run > 1 ? `${(w.idx / (w.run - 1)) * 100}% 0` : "0 0" }
          : { color: hl }) : {};
        return (
          <React.Fragment key={i}>
            <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", padding: "0.06em 0.04em 0.16em", margin: "-0.06em -0.04em -0.16em" }}>
              <span style={{
                display: "inline-block", ...hs, fontWeight: w.h && hlWeight ? hlWeight : undefined,
                transform: `translateY(${(1 - k) * 105 - ko * 60}%)`, opacity: Math.min(1, k * 1.6) * (1 - ko),
                filter: k < 0.98 || ko > 0.02 ? `blur(${(1 - k) * 6 + ko * 8}px)` : undefined,
              }}>{w.s}</span>
            </span>
            {i < toks.length - 1 ? " " : null}
          </React.Fragment>
        );
      })}
    </span>
  );
};

/** Posição de um cartão entre "em destaque no centro" (p = 0) e o seu lugar definitivo (p = 1). */
export const place = (p: number, slot: { x: number; y: number; w: number; h: number }, focus: { cx: number; cy: number; s: number }): React.CSSProperties => {
  const cx = slot.x + slot.w / 2, cy = slot.y + slot.h / 2;
  return {
    position: "absolute", left: slot.x, top: slot.y, width: slot.w, height: slot.h,
    transform: `translate(${(focus.cx - cx) * (1 - p)}px, ${(focus.cy - cy) * (1 - p)}px) scale(${mix(focus.s, 1, p)})`,
  };
};

/** Cena de nexo: frase-ponte grande, centrada, palavra por palavra (papel A). */
export const Nexo: React.FC<{ kicker?: string; lines: string[]; size?: number; dur: number; sub?: string; hl?: string }> = ({ kicker, lines, size = 76, dur, sub, hl }) => {
  const { e } = useE();
  const out = dur - 34;
  let acc = 6;
  return (
    <Stage t={TA}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 160px" }}>
        {kicker && <Overline t={TA} style={{ marginBottom: 34, opacity: Math.min(1, e(0) * 1.3) * (1 - Math.min(1, e(out, "smooth"))) }}>{kicker}</Overline>}
        {lines.map((l, i) => {
          const d = acc; acc += l.split(" ").length * 2.2 + 8;
          return (
            <div key={i} style={{ fontFamily: TA.font.display, fontSize: size, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1.12, color: TA.ink, maxWidth: 1500 }}>
              <Words text={l} d={d} out={out + i * 3} hl={hl} />
            </div>
          );
        })}
        {sub && (
          <div style={{ fontFamily: TA.font.text, fontSize: 30, color: TA.ink2, marginTop: 30, letterSpacing: "-0.01em" }}>
            <Words text={sub} d={acc + 6} st={2} out={out + 6} />
          </div>
        )}
      </AbsoluteFill>
    </Stage>
  );
};

/** Largura de um texto já com a fonte carregada (as fontes são carregadas antes do primeiro frame). */
const _cv: { c?: CanvasRenderingContext2D | null } = {};
export const textW = (text: string, family: string, px: number, weight: number, lsEm = 0) => {
  if (typeof document === "undefined") return text.length * px * 0.5;
  if (!_cv.c) _cv.c = document.createElement("canvas").getContext("2d");
  const c = _cv.c!;
  c.font = `${weight} ${px}px ${family}`;
  (c as unknown as { letterSpacing: string }).letterSpacing = `${lsEm * px}px`;
  return c.measureText(text).width;
};
