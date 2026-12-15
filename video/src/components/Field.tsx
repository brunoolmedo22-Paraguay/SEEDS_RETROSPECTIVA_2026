import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "../theme";

/** Fundo "campo": grade de medição em pontos, deriva lenta, vinheta e brilho opcional. */
export const Field: React.FC<{ glow?: string; glowX?: number; glowY?: number; glowOpacity?: number; gridOpacity?: number; drift?: number }> = ({
  glow = C.sTeal, glowX = 72, glowY = 42, glowOpacity = 0.18, gridOpacity = 1, drift = 0.25,
}) => {
  const f = useCurrentFrame();
  const off = f * drift;
  return (
    <AbsoluteFill style={{ background: C.ink }}>
      <AbsoluteFill
        style={{
          opacity: gridOpacity,
          backgroundImage: `radial-gradient(circle, rgba(170,200,230,0.20) 1.1px, transparent 1.6px)`,
          backgroundSize: "32px 32px",
          backgroundPosition: `${off}px ${off * 0.4}px`,
          maskImage: "radial-gradient(ellipse 80% 75% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 50% 50%, black 30%, transparent 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${glowX}% ${glowY}%, ${glow} 0%, transparent 42%)`,
          opacity: glowOpacity,
        }}
      />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 120% 100% at 50% 50%, transparent 55%, rgba(0,0,0,0.65) 100%)" }} />
    </AbsoluteFill>
  );
};
