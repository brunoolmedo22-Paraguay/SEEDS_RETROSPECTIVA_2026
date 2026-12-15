import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, easeInOut, prog, spr } from "../anim";
import { Field } from "../components/Field";
import { Kinetic, Wipe } from "../components/Kinetic";
import { LogoPlate } from "../components/Logos";
import { C, F } from "../theme";

const NODES = [
  { k: "FV", c: C.pv, r: 0, a: 0.2 },
  { k: "BAT", c: C.bat, r: 1, a: 1.5 },
  { k: "EOL", c: C.wind, r: 2, a: 2.6 },
  { k: "H₂", c: C.h2, r: 0, a: 3.5 },
  { k: "TER", c: C.therm, r: 1, a: 4.4 },
  { k: "REDE", c: C.grid, r: 2, a: 5.5 },
];

/** Diagrama orbital: recursos energéticos em torno de um núcleo — motivo recorrente do filme. */
export const Orbit: React.FC<{ cx: number; cy: number; start: number; scale?: number }> = ({ cx, cy, start, scale = 1 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const radii = [180, 270, 360].map((r) => r * scale);
  const tilt = 0.42;
  const rot = f * 0.006;
  const core = spr(f, fps, start + 20, 14, 1, 80);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <radialGradient id="coreG">
          <stop offset="0%" stopColor="#EAFBF4" stopOpacity={0.95} />
          <stop offset="18%" stopColor={C.sTeal} stopOpacity={0.6} />
          <stop offset="100%" stopColor={C.sBlue} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="ringG" x1="0" x2="1">
          <stop offset="0%" stopColor={C.sGreen} />
          <stop offset="50%" stopColor={C.sTeal} />
          <stop offset="100%" stopColor={C.sBlue} />
        </linearGradient>
      </defs>
      <g transform={`translate(${cx} ${cy}) rotate(-14)`}>
        {radii.map((r, i) => {
          const p = prog(f, start + i * 6, start + 50 + i * 6, easeInOut);
          const len = 2 * Math.PI * Math.sqrt((r * r + (r * tilt) ** 2) / 2);
          return (
            <ellipse key={i} rx={r} ry={r * tilt} fill="none" stroke={i === 1 ? "url(#ringG)" : "rgba(170,200,230,0.28)"}
              strokeWidth={i === 1 ? 1.6 : 1} strokeDasharray={len} strokeDashoffset={len * (1 - p)} opacity={i === 1 ? 0.8 : 1} />
          );
        })}
        <circle r={150 * scale * core} fill="url(#coreG)" opacity={0.55 + 0.1 * Math.sin(f / 12)} />
        <circle r={10 * scale * core} fill="#F4FFFB" />
        <circle r={(26 + 4 * Math.sin(f / 10)) * scale * core} fill="none" stroke="#E8FFF7" strokeOpacity={0.35} />
        {NODES.map((n, i) => {
          const r = radii[n.r];
          const a = n.a + rot * (n.r === 1 ? -1 : 1) * (1 + n.r * 0.2);
          const x = Math.cos(a) * r;
          const y = Math.sin(a) * r * tilt;
          const s = spr(f, fps, start + 34 + i * 5, 12, 0.6, 150);
          const depth = 0.75 + 0.25 * Math.sin(a);
          return (
            <g key={n.k} transform={`translate(${x} ${y}) rotate(14)`} opacity={s}>
              <line x1={0} y1={0} x2={-x * 0.9} y2={-y * 0.9} stroke={n.c} strokeOpacity={0.12 * s} />
              <circle r={22 * s * depth * scale} fill={n.c} opacity={0.16} />
              <circle r={7.5 * s * depth * scale} fill={n.c} />
              <text x={16 * scale} y={-14 * scale} fill={n.c} fontFamily={F.mono} fontSize={15 * scale} fontWeight={600} letterSpacing={1.5}>
                {n.k}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export const Capa: React.FC<{ exitAt?: number }> = ({ exitAt = 190 }) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [exitAt, exitAt + 22], [0, 1], { ...clamp, easing: easeInOut });
  const line = prog(f, 4, 40);
  return (
    <AbsoluteFill style={{ transform: `scale(${1 + out * 0.08})`, opacity: 1 - out, filter: `blur(${out * 8}px)` }}>
      <Field glowX={74} glowY={40} glowOpacity={0.2} />
      <Orbit cx={1530} cy={500} start={6} scale={0.86} />

      <div style={{ position: "absolute", left: 140, top: 96, fontFamily: F.mono, fontSize: 18, letterSpacing: 4, color: C.dim, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 64 * line, height: 2, background: C.sTeal }} />
        <Wipe start={8} dur={20}><span>BOAT_H2 · TIME DE MODELAGEM</span></Wipe>
      </div>

      <div style={{ position: "absolute", left: 132, top: 176, color: C.text, fontFamily: F.display, fontWeight: 600, fontSize: 98, lineHeight: 1.04, letterSpacing: "-0.02em" }}>
        <Kinetic text="Retrospectiva de" start={14} stagger={1.5} />
        <span style={{ display: "inline-block", marginLeft: 28, verticalAlign: "middle", position: "relative", top: -8 }}>
          <Wipe start={66} dur={18}>
            <span style={{ fontFamily: F.mono, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.dim, border: `1.5px solid ${C.line}`, borderRadius: 40, padding: "6px 16px" }}>
              2026
            </span>
          </Wipe>
        </span>
        <br />
        <Kinetic text="desenvolvimentos" start={34} stagger={1.5} />
      </div>

      <div style={{ position: "absolute", left: 140, top: 430, width: 900 }}>
        <Wipe start={78} dur={26}>
          <div style={{ fontFamily: F.mono, fontSize: 15, letterSpacing: 3, color: C.sTeal, marginBottom: 12 }}>PROJETO DE PESQUISA</div>
          <div style={{ fontFamily: F.text, fontSize: 27, lineHeight: 1.42, color: "#C3CDD8", fontWeight: 400 }}>
            Sistema de Gestão de Energia para Otimização da Autonomia e Coordenação do Despacho
            Solar-Bateria-Hidrogênio em Embarcação Movida a Hidrogênio Verde
          </div>
        </Wipe>
      </div>

      <div style={{ position: "absolute", left: 140, top: 632, display: "flex", gap: 64, alignItems: "flex-end" }}>
        <Wipe start={100} dur={22}>
          <div style={{ fontFamily: F.text, fontSize: 38, fontWeight: 650, color: C.text, letterSpacing: "-0.01em" }}>Bruno Manuel Olmedo Chávez</div>
          <div style={{ fontFamily: F.mono, fontSize: 17, letterSpacing: 2.5, color: C.dim, marginTop: 8 }}>TIME DE MODELAGEM · PROJETO BOAT_H2</div>
        </Wipe>
        <Wipe start={116} dur={22}>
          <div style={{ borderLeft: `2px solid ${C.sTeal}`, paddingLeft: 22 }}>
            <div style={{ fontFamily: F.mono, fontSize: 15, letterSpacing: 3, color: C.dim }}>APOIO FINANCEIRO</div>
            <div style={{ fontFamily: F.text, fontSize: 26, fontWeight: 600, color: C.text, marginTop: 6 }}>CNPq — Processo nº 460014/2025-0</div>
          </div>
        </Wipe>
      </div>

      <div style={{ position: "absolute", left: 140, top: 840 }}>
        <LogoPlate start={146} width={1640} height={150} />
      </div>
    </AbsoluteFill>
  );
};
