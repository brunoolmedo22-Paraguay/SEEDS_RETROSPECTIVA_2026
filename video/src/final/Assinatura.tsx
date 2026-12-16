// Assinatura de autoria (revisão v5): logos do LACA e do GPEnSE à esquerda, "Eng. Bruno Olmedo" à direita,
// em todas as cenas exceto a capa e o encerramento. Três variantes para aprovação.
import React from "react";
import { Img, staticFile } from "remotion";

export type AssV = "limpo" | "vidro" | "filete";
const INK = "#3A3F47";

// claro ∈ [0,1]: sobre fundo escuro (água da cena da embarcação) o nome clareia e os logos ganham halo claro.
const Logos: React.FC<{ h: number; claro?: number }> = ({ h, claro = 0 }) => {
  const halo = claro > 0.01 ? `drop-shadow(0 0 ${4 + 6 * claro}px rgba(255,255,255,${0.85 * claro})) drop-shadow(0 0 2px rgba(255,255,255,${0.9 * claro}))` : undefined;
  return (
  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
    <Img src={staticFile("img/logos/03_LACA.png")} style={{ height: h * 0.62, filter: halo }} />
    <div style={{ width: 1.5, height: h * 0.7, background: claro > 0.5 ? "rgba(255,255,255,0.4)" : "rgba(58,63,71,0.22)" }} />
    <Img src={staticFile("img/logos/04_GPEnSE.png")} style={{ height: h, filter: halo }} />
  </div>
  );
};
const Nome: React.FC<{ size: number; color?: string }> = ({ size, color = INK }) => (
  <div style={{ fontFamily: "Inter, sans-serif", fontSize: size, fontWeight: 650, letterSpacing: "0.01em", color, whiteSpace: "nowrap" }}>
    <span style={{ fontWeight: 450, opacity: 0.8 }}>Eng.</span> Bruno Olmedo
  </div>
);

const mixHex = (a: number[], b: number[], k: number) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * k)).join(",")})`;

export const Assinatura: React.FC<{ v: AssV; o?: number; claro?: number }> = ({ v, o = 1, claro = 0 }) => {
  if (v === "vidro") {
    const pill: React.CSSProperties = { display: "flex", alignItems: "center", padding: "10px 20px", borderRadius: 999, background: "rgba(255,255,255,0.78)", backdropFilter: "blur(14px)", boxShadow: "0 6px 20px rgba(20,30,45,0.12)", border: "1px solid rgba(255,255,255,0.6)" };
    return (
      <div style={{ position: "absolute", left: 40, right: 40, bottom: 26, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: o, zIndex: 100 }}>
        <div style={pill}><Logos h={40} /></div>
        <div style={pill}><Nome size={19} /></div>
      </div>
    );
  }
  if (v === "filete") {
    return (
      <div style={{ position: "absolute", left: 120, right: 120, bottom: 24, opacity: o, zIndex: 100 }}>
        <div style={{ height: 1.5, background: "rgba(58,63,71,0.16)", marginBottom: 12 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Logos h={34} />
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 8, height: 8, borderRadius: 4, background: "linear-gradient(135deg,#E89B0C,#0E9E8E,#7C4DDB)" }} />
            <Nome size={18} />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", left: 48, right: 52, bottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: o, zIndex: 100 }}>
      <Logos h={40} claro={claro} />
      <Nome size={20} color={mixHex([58, 63, 71], [246, 249, 252], claro)} />
    </div>
  );
};
