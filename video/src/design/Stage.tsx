import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Tokens } from "./tokens";

/** Fundo da direção. A: luz difusa (lavagens pastel lentas). B: papel quente. C: cinza agrupado do iOS. */
export const Stage: React.FC<{ t: Tokens; children?: React.ReactNode; tone?: "cool" | "warm" | "neutral" }> = ({ t, children, tone = "cool" }) => {
  const f = useCurrentFrame();
  const drift = Math.sin(f / 90) * 30;
  let layers: React.ReactNode = null;
  if (t.id === "A") {
    const c1 = tone === "warm" ? "rgba(255,214,190,0.55)" : "rgba(190,215,255,0.55)";
    const c2 = tone === "warm" ? "rgba(255,236,200,0.5)" : "rgba(220,205,255,0.38)";
    layers = (
      <>
        <AbsoluteFill style={{ background: `radial-gradient(900px 700px at ${18 + drift / 40}% 12%, ${c1}, transparent 70%)` }} />
        <AbsoluteFill style={{ background: `radial-gradient(1000px 800px at ${86 - drift / 40}% 96%, ${c2}, transparent 70%)` }} />
        <AbsoluteFill style={{ background: "radial-gradient(1400px 700px at 50% -10%, rgba(255,255,255,0.9), transparent 70%)" }} />
      </>
    );
  } else if (t.id === "B") {
    layers = <AbsoluteFill style={{ background: "radial-gradient(1600px 1000px at 40% 30%, rgba(255,255,255,0.7), transparent 80%)" }} />;
  } else {
    layers = <AbsoluteFill style={{ background: "linear-gradient(180deg, #F4F5F8 0%, #E9ECF1 100%)" }} />;
  }
  return (
    <AbsoluteFill style={{ background: t.bg, fontFamily: t.font.text, color: t.ink, WebkitFontSmoothing: "antialiased" }}>
      {layers}
      {children}
    </AbsoluteFill>
  );
};
