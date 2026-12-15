import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { spr } from "../anim";

// Ordem e arquivos conforme ACERVO/01_INSTITUCIONAL/logos/LEIA.txt (sem alterar as marcas).
// Alturas ópticas em px para escala 1.0 (equilíbrio visual entre marcas com proporções distintas).
export const LOGOS = [
  { file: "img/logos/01_CEAR.png", h: 92, alt: "CEAR" },
  { file: "img/logos/02_Programa_verde.png", h: 62, alt: "Programa (logotipo verde)" },
  { file: "img/logos/03_LACA.png", h: 46, alt: "LACA" },
  { file: "img/logos/04_GPEnSE.png", h: 96, alt: "GPEnSE" },
  { file: "img/logos/05_UFPB.png", h: 104, alt: "UFPB" },
  { file: "img/logos/06_UNILA.png", h: 92, alt: "UNILA" },
];

/** Faixa branca com os seis logotipos originais (fundo branco = coerente com o fundo opaco da UFPB). */
export const LogoPlate: React.FC<{ start: number; scale?: number; width?: number; height?: number; radius?: number; gap?: number }> = ({
  start, scale = 1, width = 1640, height = 150, radius = 22, gap,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const plate = spr(f, fps, start, 20, 1, 90);
  return (
    <div
      style={{
        width, height, borderRadius: radius, background: "#FFFFFF",
        display: "flex", alignItems: "center", justifyContent: gap ? "center" : "space-evenly", gap,
        transform: `translateY(${(1 - plate) * 50}px)`,
        clipPath: `inset(${(1 - Math.min(1, plate * 1.15)) * 100}% 0 0 0 round ${radius}px)`, boxShadow: "0 30px 80px rgba(0,0,0,0.45)", overflow: "hidden",
      }}
    >
      {LOGOS.map((l, i) => {
        const s = spr(f, fps, start + 8 + i * 4, 16, 0.8, 120);
        return (
          <Img
            key={l.file}
            src={staticFile(l.file)}
            style={{ height: l.h * scale, width: "auto", opacity: s, transform: `translateY(${(1 - s) * 24}px) scale(${0.9 + s * 0.1})` }}
          />
        );
      })}
    </div>
  );
};
