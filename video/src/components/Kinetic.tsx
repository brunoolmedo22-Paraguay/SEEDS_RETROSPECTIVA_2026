import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, spr } from "../anim";
import { interpolate } from "remotion";

/**
 * Tipografia cinética: cada caractere sobe de uma máscara com leve desfoque,
 * em cascata. As palavras não quebram no meio.
 */
export const Kinetic: React.FC<{
  text: string; start: number; stagger?: number; style?: React.CSSProperties; rise?: number; exitAt?: number; exitDur?: number;
}> = ({ text, start, stagger = 1.6, style, rise = 0.9, exitAt, exitDur = 14 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  let idx = 0;
  const words = text.split(" ");
  return (
    <span style={{ display: "inline-block", ...style }}>
      {words.map((w, wi) => (
        <span key={wi} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
          {[...w].map((ch) => {
            const i = idx++;
            const s = spr(f, fps, start + i * stagger, 16, 0.7, 140);
            const out = exitAt !== undefined ? interpolate(f, [exitAt + i * 0.6, exitAt + i * 0.6 + exitDur], [0, 1], clamp) : 0;
            const y = (1 - s) * rise * 100 - out * 60;
            return (
              <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.08em", marginBottom: "-0.08em" }}>
                <span
                  style={{
                    display: "inline-block",
                    transform: `translateY(${y}%)`,
                    opacity: Math.min(1, s * 1.4) * (1 - out),
                    filter: `blur(${(1 - s) * 6}px)`,
                  }}
                >
                  {ch}
                </span>
              </span>
            );
          })}
          {wi < words.length - 1 ? <span style={{ display: "inline-block", width: "0.3em" }} /> : null}
        </span>
      ))}
    </span>
  );
};

/** Revelação por cortina (clip) da esquerda para a direita. */
export const Wipe: React.FC<{ start: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ start, dur = 22, children, style }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 4) });
  return (
    <div style={{ clipPath: `inset(-10% ${100 - t * 100}% -10% 0)`, transform: `translateX(${(1 - t) * -18}px)`, opacity: t > 0 ? 1 : 0, ...style }}>
      {children}
    </div>
  );
};

/** Texto mono que "digita" (para metadados e terminais ilustrativos). */
export const Typed: React.FC<{ text: string; start: number; cps?: number; style?: React.CSSProperties; cursor?: boolean }> = ({ text, start, cps = 40, style, cursor = true }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = Math.max(0, Math.min(text.length, Math.floor(((f - start) / fps) * cps)));
  const blink = Math.floor(f / 8) % 2 === 0;
  return (
    <span style={style}>
      {text.slice(0, n)}
      {cursor && f >= start && (n < text.length || blink) ? <span style={{ opacity: 0.8 }}>▍</span> : null}
    </span>
  );
};
