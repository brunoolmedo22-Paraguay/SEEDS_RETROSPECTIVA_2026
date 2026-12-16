import React from "react";
import { Img, staticFile } from "remotion";
import { Tokens } from "./tokens";

/**
 * Os seis logotipos oficiais (arquivos originais; só margens recortadas). Ordem do BRIEFING.
 * `optico` compensa a densidade visual de cada desenho (área ótica ≈ igual), sem distorcer proporções.
 */
export const LOGOS = [
  { id: "cear", src: "img/logos/01_CEAR.png", w: 145, h: 137, optico: 1.0 },
  { id: "verde", src: "img/logos/02_Programa_verde.png", w: 223, h: 79, optico: 1.0 },
  { id: "laca", src: "img/logos/03_LACA.png", w: 221, h: 63, optico: 0.98 },
  { id: "gpense", src: "img/logos/04_GPEnSE.png", w: 150, h: 150, optico: 1.1 },
  { id: "ufpb", src: "img/logos/05_UFPB.png", w: 285, h: 461, optico: 1.0, opaco: true },
  { id: "unila", src: "img/logos/06_UNILA.png", w: 790, h: 488, optico: 1.2 },
] as const;

/** Tamanho ótico de um logotipo dentro de uma caixa bw×bh. */
export const fitLogo = (l: (typeof LOGOS)[number], bw: number, bh: number, fill = 0.6) => {
  const asp = l.w / l.h;
  const A = (bh * fill) ** 2 * l.optico ** 2;
  let h = Math.sqrt(A / asp);
  h = Math.min(h, bh * 0.78);
  let w = h * asp;
  if (w > bw * 0.84) { w = bw * 0.84; h = w / asp; }
  return { w, h };
};

/** Fila de logotipos: "tiles" (placas brancas iguais), "bare" (sobre o fundo, alinhamento ótico), "capsule" (cápsula de vidro). */
export const LogoRow: React.FC<{
  t: Tokens; variant?: "tiles" | "bare"; bw?: number; bh?: number; gap?: number; fill?: number; reveal?: number[]; style?: React.CSSProperties; tileBg?: string; tileR?: number; shadow?: boolean;
}> = ({ t, variant = "tiles", bw = 230, bh = 140, gap = 22, fill = 0.6, reveal, style, tileBg = "#FFFFFF", tileR, shadow = true }) => (
  <div style={{ display: "flex", gap, alignItems: "center", ...style }}>
    {LOGOS.map((l, i) => {
      const { w, h } = fitLogo(l, bw, bh, fill);
      const k = reveal ? reveal[i] : 1;
      return (
        <div key={l.id} style={{
          width: bw, height: bh, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          background: variant === "tiles" ? tileBg : "transparent", borderRadius: tileR ?? t.radius.m,
          boxShadow: variant === "tiles" && shadow ? t.shadow.s : undefined, border: variant === "tiles" ? `1px solid ${t.hair}` : undefined,
          opacity: Math.min(1, k * 1.3), transform: `translateY(${(1 - k) * 16}px) scale(${0.96 + 0.04 * k})`,
        }}>
          <Img src={staticFile(l.src)} style={{ width: w, height: h, objectFit: "contain", mixBlendMode: "opaco" in l ? "multiply" : undefined }} />
        </div>
      );
    })}
  </div>
);
