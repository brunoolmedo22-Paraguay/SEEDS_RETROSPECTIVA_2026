import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, easeInOut, easeOut, mix, prog, spr } from "../anim";
import { Field } from "../components/Field";
import { Wipe } from "../components/Kinetic";
import { BANCADAS, tabRect } from "../recursos";
import { C, F } from "../theme";
import { ChapterHead } from "./EnergyMultimodel";

// Núcleo do EMS e posições finais dos módulos (anel).
const CORE = { x: 960, y: 560 };
type Mod = { id: string; label: string; cor: string; icon?: string; x: number; y: number; ligado: boolean; from?: number; nota?: string };

// Módulos que vêm das abas (mesma ordem) + novos nós (rede/PCC e demanda).
// A térmica permanece disponível como modelo, mas não entra no despacho MILP–MPC
// (bloqueio documentado no SEEDS: M19/CVU não implementado) — por isso fica tracejada e sem ligação.
const MODS: Mod[] = [
  { id: "solar", label: "Fotovoltaica", cor: C.pv, icon: "em/solar_icone.png", x: 470, y: 330, ligado: true, from: 0 },
  { id: "bateria", label: "Bateria", cor: C.bat, icon: "em/bateria_icone.png", x: 1450, y: 330, ligado: true, from: 1 },
  { id: "eolica", label: "Eólica", cor: C.wind, icon: "em/eolica_icone.png", x: 380, y: 560, ligado: true, from: 2 },
  { id: "h2", label: "PEMFC · H₂", cor: C.h2, icon: "em/h2_icone.png", x: 1540, y: 560, ligado: true, from: 3 },
  { id: "termica", label: "Térmica", cor: C.therm, icon: "em/termica_icone.png", x: 300, y: 860, ligado: false, from: 4, nota: "modelo disponível" },
  { id: "rede", label: "Rede · PCC", cor: C.grid, x: 1450, y: 790, ligado: true },
  { id: "carga", label: "Demanda", cor: "#D8DEE6", x: 470, y: 790, ligado: true },
];
const CHIP = { w: 236, h: 64 };

const GridIcon: React.FC<{ c: string }> = ({ c }) => (
  <svg width={40} height={40} viewBox="0 0 40 40">
    <path d="M20 4 L12 36 M20 4 L28 36 M9 14 H31 M7 22 H33 M14 28 H26" stroke={c} strokeWidth={2.2} fill="none" strokeLinecap="round" />
  </svg>
);
const LoadIcon: React.FC<{ c: string }> = ({ c }) => (
  <svg width={40} height={40} viewBox="0 0 40 40">
    <path d="M8 34 V18 L20 8 L32 18 V34 Z M16 34 V24 H24 V34" stroke={c} strokeWidth={2.2} fill="none" strokeLinejoin="round" />
  </svg>
);

const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
};
const bez = (t: number, p0: number, p1: number, p2: number, p3: number) =>
  (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3 * p3;

// Barras de despacho CONCEITUAIS (forma ilustrativa, sem escala nem unidade; não são dados de rodada).
const NI = 48;
const conceptual = (i: number) => {
  const h = i / NI;
  const dem = 0.55 + 0.18 * Math.sin((h - 0.3) * Math.PI * 2) + 0.12 * Math.exp(-(((h - 0.8) / 0.07) ** 2));
  const pv = Math.max(0, Math.sin((h - 0.25) * Math.PI * 2)) * 0.5 * (h > 0.25 && h < 0.75 ? 1 : 0);
  const bat = h > 0.72 && h < 0.92 ? 0.22 * Math.sin(((h - 0.72) / 0.2) * Math.PI) : 0;
  const fc = h > 0.78 && h < 0.88 ? 0.08 : 0;
  const pvU = Math.min(pv, dem * 0.85);
  const grid = Math.max(0.04, dem - pvU - bat - fc);
  return [
    { v: grid, c: C.grid },
    { v: pvU, c: C.pv },
    { v: bat, c: C.bat },
    { v: fc, c: C.h2 },
  ];
};

export const Integracao: React.FC<{ seedsAt: number }> = ({ seedsAt }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fase 2: o anel recua para o alto e abre espaço para a linha do tempo.
  const up = prog(f, 72, 100, easeInOut);
  const ringScale = mix(1, 0.66, up);
  const ringDy = mix(0, -242, up);
  const toRing = (x: number, y: number) => ({ x: CORE.x + (x - CORE.x) * ringScale, y: CORE.y + (y - CORE.y) * ringScale + ringDy });

  // Fase 3: tudo converge para o emblema SEEDS.
  const conv = prog(f, seedsAt - 14, seedsAt + 8, easeInOut);
  const sceneOp = 1 - conv;

  const core = toRing(CORE.x, CORE.y);
  const coreS = spr(f, fps, 22, 15, 0.9, 110);

  const steps = ["Planejamento de longo prazo", "Sinal de valor futuro", "MPC de curto prazo", "Despacho coordenado"];
  const stepOn = [86, 96, 106, seedsAt - 26];

  // Timeline
  const TL = { x: 300, y: 930, w: 1320 };
  const iw = TL.w / NI;
  const mpcSteps = [92, 110, 128, 146, 164];
  const winW = 12; // intervalos na janela MPC
  let stepIdx = -1;
  mpcSteps.forEach((t, i) => { if (f >= t) stepIdx = i; });
  const applied = stepIdx < 0 ? 0 : (stepIdx + 1) * 6; // blocos aplicados (m) — ilustrativo
  const wStart = (() => {
    if (stepIdx < 0) return 0;
    const s = spr(f, fps, mpcSteps[stepIdx], 18, 0.8, 160);
    return mix(stepIdx * 6, (stepIdx + 1) * 6, s);
  })();
  const tlOp = prog(f, 80, 100) * sceneOp;

  return (
    <AbsoluteFill>
      <Field glow={C.sTeal} glowX={50} glowY={mix(52, 28, up)} glowOpacity={0.16} gridOpacity={0.7} />

      <div style={{ opacity: sceneOp }}>
        <ChapterHead n="06" title="Gerenciamento energético" sub="EMS hierárquico MILP–MPC · contribuição própria" start={10} />
      </div>

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: sceneOp }}>
        <defs>
          <linearGradient id="coreBorder" x1="0" x2="1">
            <stop offset="0%" stopColor={C.sGreen} />
            <stop offset="50%" stopColor={C.sTeal} />
            <stop offset="100%" stopColor={C.sBlue} />
          </linearGradient>
        </defs>
        {/* ligações: representação energética comum */}
        {MODS.filter((m) => m.ligado).map((m, i) => {
          const p = toRing(m.x, m.y);
          const t0 = 44 + i * 5;
          const d = prog(f, t0, t0 + 18, easeInOut);
          const len = 900;
          const sx = p.x + (p.x < core.x ? CHIP.w / 2 : -CHIP.w / 2) * ringScale;
          const path = curve(sx, p.y, core.x, core.y);
          const mx = (sx + core.x) / 2;
          return (
            <g key={m.id}>
              <path d={path} stroke={m.cor} strokeOpacity={0.55} strokeWidth={2} fill="none" strokeDasharray={len} strokeDashoffset={len * (1 - d)} />
              {d >= 1
                ? [0, 0.5].map((o) => {
                    const tt = ((f - t0) / 40 + o) % 1;
                    const x = bez(tt, sx, mx, mx, core.x);
                    const y = bez(tt, p.y, p.y, core.y, core.y);
                    return <circle key={o} cx={x} cy={y} r={4} fill={m.cor} opacity={0.9} style={{ filter: `drop-shadow(0 0 6px ${m.cor})` }} />;
                  })
                : null}
            </g>
          );
        })}
      </svg>

      {/* núcleo EMS */}
      <div
        style={{
          position: "absolute", left: core.x, top: core.y, width: 420, height: 168, marginLeft: -210, marginTop: -84,
          transform: `scale(${coreS * ringScale})`, opacity: coreS * sceneOp, borderRadius: 26, padding: 2,
          background: `linear-gradient(90deg, ${C.sGreen}, ${C.sTeal}, ${C.sBlue})`, boxShadow: `0 0 80px ${C.sTeal}44`,
        }}
      >
        <div style={{ width: "100%", height: "100%", borderRadius: 24, background: "#0A1016", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: F.mono, fontSize: 16, letterSpacing: 3.5, color: C.dim }}>EMS HIERÁRQUICO</div>
          <div style={{ fontFamily: F.display, fontSize: 56, fontWeight: 650, color: C.text, marginTop: 6, letterSpacing: "-0.01em" }}>MILP–MPC</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: core.x - 300, width: 600, top: core.y + 104 * ringScale + 10, textAlign: "center", fontFamily: F.mono, fontSize: 16, letterSpacing: 2.5, color: C.sTeal, opacity: prog(f, 70, 84) * (1 - up) * sceneOp }}>
        REPRESENTAÇÃO ENERGÉTICA COMUM
      </div>

      {/* módulos (as abas se desprendem da janela) */}
      {MODS.map((m, i) => {
        const p = toRing(m.x, m.y);
        let x = p.x, y = p.y, op = 1, sc = ringScale;
        if (m.from !== undefined) {
          const r = tabRect(m.from);
          const s = spr(f, fps, 6 + m.from * 3, 16, 0.9, 90);
          x = mix(r.x + r.w / 2, p.x, s);
          y = mix(r.y + r.h / 2, p.y, s);
          sc = mix(0.72, ringScale, s);
        } else {
          const s = spr(f, fps, 30 + i, 14, 0.7, 120);
          op = s;
          sc = ringScale * (0.8 + 0.2 * s);
        }
        const dim = !m.ligado;
        return (
          <div
            key={m.id}
            style={{
              position: "absolute", left: x - CHIP.w / 2, top: y - CHIP.h / 2, width: CHIP.w, height: CHIP.h, transform: `scale(${sc})`,
              opacity: op * sceneOp * (dim ? mix(1, 0.55, prog(f, 40, 60)) : 1), borderRadius: 16, display: "flex", alignItems: "center", gap: 14, paddingLeft: 12,
              background: "rgba(14,20,28,0.92)", border: `1.5px ${dim ? "dashed" : "solid"} ${m.cor}${dim ? "88" : "cc"}`,
              boxShadow: dim ? undefined : `0 0 40px ${m.cor}22`,
            }}
          >
            {m.icon ? (
              <Img src={staticFile(`img/${m.icon}`)} style={{ width: 42, height: 42, borderRadius: 10 }} />
            ) : m.id === "rede" ? <GridIcon c={m.cor} /> : <LoadIcon c={m.cor} />}
            <div>
              <div style={{ fontFamily: F.text, fontWeight: 650, fontSize: 21, color: C.text }}>{m.label}</div>
              {m.nota ? <div style={{ fontFamily: F.mono, fontSize: 12, color: C.dim, letterSpacing: 1, marginTop: 2 }}>{m.nota}</div> : null}
            </div>
          </div>
        );
      })}

      {/* rótulo de transição: antes, simulação independente */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 168, textAlign: "center", fontFamily: F.mono, fontSize: 17, letterSpacing: 3, color: C.dim, opacity: interpolate(f, [8, 18, 36, 46], [0, 1, 1, 0], clamp) * sceneOp }}>
        DE BANCADAS INDEPENDENTES → A UM DESPACHO COORDENADO
      </div>

      {/* etapas da hierarquia */}
      <div style={{ position: "absolute", left: TL.x, top: 596, width: TL.w, display: "flex", gap: 14, opacity: tlOp }}>
        {steps.map((s, i) => {
          const on = prog(f, stepOn[i], stepOn[i] + 10);
          return (
            <div key={s} style={{ flex: 1, display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  flex: 1, borderRadius: 12, padding: "14px 16px", whiteSpace: "nowrap", border: `1.5px solid ${on > 0.5 ? C.sTeal : "rgba(160,190,220,0.2)"}`,
                  background: `rgba(26,163,154,${0.16 * on})`, fontFamily: F.text, fontWeight: 650, fontSize: 18, color: on > 0.5 ? C.text : C.dim,
                  transform: `translateY(${(1 - on) * 6}px)`,
                }}
              >
                <span style={{ fontFamily: F.mono, fontSize: 14, color: C.sTeal, marginRight: 10 }}>{String(i + 1).padStart(2, "0")}</span>
                {s}
              </div>
              {i < steps.length - 1 ? <div style={{ color: C.dim, fontSize: 22, opacity: on }}>→</div> : null}
            </div>
          );
        })}
      </div>

      {/* linha do tempo conceitual: horizonte longo, sinal de valor futuro e janela MPC deslizante */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: tlOp }}>
        {/* horizonte de planejamento */}
        {(() => {
          const d = prog(f, 84, 100, easeInOut);
          const y = 700;
          return (
            <g>
              <path d={`M ${TL.x} ${y + 12} V ${y} H ${TL.x + TL.w * d} ${d >= 1 ? `V ${y + 12}` : ""}`} stroke="rgba(200,215,230,0.55)" strokeWidth={1.6} fill="none" />
              <text x={TL.x} y={y - 12} fill={C.dim} fontFamily={F.mono} fontSize={14} letterSpacing={2} opacity={d}>PLANEJADOR · HORIZONTE AMPLIADO</text>
            </g>
          );
        })()}
        {/* sinal de valor futuro: do planejador para a fronteira da janela MPC */}
        {(() => {
          const d = prog(f, 96, 112, easeOut);
          const x2 = TL.x + (wStart + winW) * iw;
          return (
            <g opacity={d}>
              <path d={`M ${x2 + 120} 712 C ${x2 + 60} 712, ${x2} 730, ${x2} 760`} stroke={C.sGreen} strokeWidth={2} fill="none" strokeDasharray="5 5" />
              <path d={`M ${x2 - 6} 752 L ${x2} 764 L ${x2 + 6} 752`} stroke={C.sGreen} strokeWidth={2} fill="none" />
              <text x={x2 + 128} y={717} fill={C.sGreen} fontFamily={F.mono} fontSize={14} letterSpacing={1.5}>valor futuro</text>
            </g>
          );
        })()}
        {/* barras: aplicadas (sólidas) × planejadas na janela (contorno) */}
        {Array.from({ length: NI }).map((_, i) => {
          const segs = conceptual(i);
          const isApplied = i < applied;
          const inWin = i >= Math.floor(wStart) && i < wStart + winW;
          if (!isApplied && !inWin) return null;
          let y = TL.y;
          const appear = isApplied ? prog(f, mpcSteps[Math.floor(i / 6)] ?? 0, (mpcSteps[Math.floor(i / 6)] ?? 0) + 10) : 1;
          return (
            <g key={i}>
              {segs.map((s, j) => {
                const h = s.v * 150 * appear;
                y -= h;
                return isApplied ? (
                  <rect key={j} x={TL.x + i * iw + 2} y={y} width={iw - 4} height={Math.max(0, h)} fill={s.c} opacity={0.92} />
                ) : (
                  <rect key={j} x={TL.x + i * iw + 3} y={y} width={iw - 6} height={Math.max(0, h)} fill="none" stroke={s.c} strokeOpacity={0.6} strokeWidth={1.2} />
                );
              })}
            </g>
          );
        })}
        {/* janela MPC */}
        {stepIdx >= 0 ? (
          <g>
            <rect x={TL.x + wStart * iw} y={760} width={winW * iw} height={TL.y - 760 + 14} rx={10} fill="rgba(31,127,208,0.08)" stroke={C.sBlue} strokeWidth={2} />
            <text x={TL.x + wStart * iw + 12} y={784} fill={C.sBlue} fontFamily={F.mono} fontSize={14} fontWeight={600} letterSpacing={1.5}>JANELA MPC</text>
          </g>
        ) : null}
        <line x1={TL.x} x2={TL.x + TL.w} y1={TL.y + 1} y2={TL.y + 1} stroke="rgba(200,215,230,0.4)" />
        {Array.from({ length: NI / 6 + 1 }).map((_, i) => (
          <line key={i} x1={TL.x + i * 6 * iw} x2={TL.x + i * 6 * iw} y1={TL.y} y2={TL.y + 8} stroke="rgba(200,215,230,0.4)" />
        ))}
      </svg>

      {/* objetivos do despacho */}
      <div style={{ position: "absolute", left: TL.x, top: 966, display: "flex", gap: 14, opacity: tlOp }}>
        {["Atende a demanda", "Respeita restrições operacionais", "Minimiza o custo"].map((t, i) => (
          <Wipe key={t} start={120 + i * 8} dur={14}>
            <div style={{ fontFamily: F.mono, fontSize: 15, letterSpacing: 1.2, color: C.text, border: `1px solid ${C.line}`, borderRadius: 30, padding: "8px 16px" }}>
              <span style={{ color: C.sGreen }}>✓</span> {t}
            </div>
          </Wipe>
        ))}
      </div>
      <div style={{ position: "absolute", right: 300, top: 1034, fontFamily: F.mono, fontSize: 13, color: "rgba(124,138,156,0.85)", letterSpacing: 1, opacity: tlOp }}>
        Representação conceitual · sem escala · não são resultados de rodada
      </div>

      {/* SEEDS — emblema e palavra oficiais */}
      <SeedsReveal start={seedsAt} />
    </AbsoluteFill>
  );
};

export const SeedsReveal: React.FC<{ start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spr(f, fps, start, 16, 1, 90);
  const ring = prog(f, start - 4, start + 30, easeOut);
  if (f < start - 6) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", width: 900 * ring, height: 900 * ring, borderRadius: "50%", border: `1.5px solid ${C.sTeal}`, opacity: (1 - ring) * 0.8 }} />
      <div style={{ position: "absolute", width: 560, height: 560, borderRadius: "50%", background: `radial-gradient(circle, ${C.sTeal}40, transparent 65%)`, opacity: e }} />
      <div style={{ display: "flex", alignItems: "center", gap: 46, transform: `translateY(-10px)` }}>
        <Img src={staticFile("img/seeds/emblema.png")} style={{ height: 250, transform: `scale(${0.6 + 0.4 * e}) rotate(${(1 - e) * -8}deg)`, opacity: Math.min(1, e * 1.5) }} />
        <div>
          <Wipe start={start + 10} dur={24}>
            <Img src={staticFile("img/seeds/palavra.png")} style={{ height: 112, display: "block" }} />
          </Wipe>
          <Wipe start={start + 24} dur={22}>
            <div style={{ fontFamily: F.text, fontSize: 31, color: "#D5DEE7", marginTop: 18, letterSpacing: 0.2 }}>Smart Energy Ecosystem for Decision Support</div>
          </Wipe>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 120, fontFamily: F.mono, fontSize: 17, letterSpacing: 4, color: C.dim, opacity: prog(f, start + 36, start + 50) }}>
        07 · A PRINCIPAL ENTREGA
      </div>
    </AbsoluteFill>
  );
};
