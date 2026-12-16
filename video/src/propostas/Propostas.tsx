// Propostas visuais (não entram no filme): assinatura de autoria sobre o filme e variantes da capa.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Filme } from "../filme/Filme";
import { Assinatura, AssV } from "../final/Assinatura";
import { F01_Capa } from "../final/F_Inicio";

export const PropAssinatura: React.FC<{ v: AssV }> = ({ v }) => (
  <AbsoluteFill>
    <Filme />
    <Assinatura v={v} />
  </AbsoluteFill>
);
export const PropCapa: React.FC<{ nomeV: number }> = ({ nomeV }) => <F01_Capa nomeV={nomeV} />;
