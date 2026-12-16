// Cena animada do Energy Multimodel: o cursor percorre as bancadas (solar → eólica → bateria → hidrogênio
// → térmica); no fim, os ícones dos recursos se desprendem da barra lateral e pousam exatamente nas
// posições dos cartões da cena seguinte (EMS hierárquico MILP–MPC), que entra por dissolução.
import React from "react";
import { interpolate, Easing } from "remotion";
import { ResId, RES } from "../design/tokens";
import { Stage } from "../design/Stage";
import { ResIcon } from "../design/Icons";
import { Pill } from "../design/Surface";
import { Cursor } from "../design/Window";
import { EMWindow, Bench } from "../design/EMApp";
import { enter, prog, mix, sp } from "../design/motion";
import { Cpu } from "lucide-react";
import { Tile } from "../design/Icons";
import { TXT } from "../content";
import { TC, M, useE, HeadC, Fonte } from "../final/kit";
import { along, press } from "../final/anim";
import { Words } from "../final/motion2";

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// geometria medida no still da bancada (janela em M,214; barra lateral "big" 1,12×)
const ICON_X = 149.1, ICON_Y0 = 398.7, PITCH = 56, ICON = 33.6;
const ITEM_Y = (k: number) => ICON_Y0 + ICON / 2 + PITCH * k;
const CUR_X = 232;

export const SEG: { b: Bench; at: number; res: ResId; milp: number }[] = [
  { b: "solar", at: 0, res: "pv", milp: 0 },
  { b: "eolica", at: 144, res: "wind", milp: 1 },
  { b: "bateria", at: 212, res: "bat", milp: 2 },
  { b: "h2", at: 280, res: "h2", milp: 3 },
  { b: "termica", at: 348, res: "therm", milp: 5 },
];
export const EM_CLIQUES = SEG.slice(1).map((s) => s.at - 2);
const D0 = 408; // início do desprendimento
// nexo "Por isso… otimizador" → as fontes se conectam a um núcleo que vira o cartão do EMS (mesma geometria da cena MILP–MPC)
const NX = 462, NX_OUT = 590, LN0 = 598, GROW = 640;
const CORE = { x: 640, y: 380, w: 320, h: 300 };

const CUR: [number, number, number][] = [
  [104, 760, 960], [136, CUR_X, ITEM_Y(1)],
  [196, CUR_X, ITEM_Y(1)], [208, CUR_X, ITEM_Y(2)],
  [264, CUR_X, ITEM_Y(2)], [276, CUR_X, ITEM_Y(3)],
  [332, CUR_X, ITEM_Y(3)], [344, CUR_X, ITEM_Y(4)],
  [372, CUR_X, ITEM_Y(4)], [400, 420, 820],
];

export const S_EM: React.FC = () => {
  const { e, f, fps } = useE();
  const w = e(6, "smooth");
  let cur = 0;
  SEG.forEach((s, i) => { if (f >= s.at) cur = i; });
  const det = prog(f, D0, D0 + 34, Easing.bezier(0.4, 0, 0.2, 1));
  const win = (i: number, op: number) => {
    const s = SEG[i];
    const p = i === 0 ? Math.min(1, Math.max(0, (f - 16) / 70)) : Math.min(1, Math.max(0, (f - s.at - 4) / 50));
    return (
      <div key={s.b} style={{ position: "absolute", inset: 0, opacity: op }}>
        <EMWindow t={TC} bench={s.b} w={1680} h={772} p={p} big sidebarW={300} id={`fe-${s.b}`} style={{ borderRadius: 34 }} />
      </div>
    );
  };
  const [cx, cy] = along(f, CUR);
  const cOp = interpolate(f, [104, 116, 380, 398], [0, 1, 1, 0], cl);
  return (
    <Stage t={TC}>
      <HeadC n="04" cap="Energy Multimodel" title="A primeira plataforma" sub="uma bancada de modelagem por recurso" o={1 - prog(f, 452, 464)} />
      <div style={{ position: "absolute", right: M, top: 128, ...enter(e(8)), opacity: Math.min(1, e(8) * 1.25) * (1 - det) }}>
        <Pill t={TC} size={17} bg="#fff" color={TC.ink2} style={{ boxShadow: TC.shadow.s }}>Simulação independente por recurso · ainda sem coordenação conjunta</Pill>
      </div>
      <div style={{ position: "absolute", left: M, top: 214, width: 1680, height: 772, opacity: Math.min(1, w * 1.5) * (1 - det), transform: `translateY(${(1 - w) * 70}px) scale(${(0.96 + 0.04 * w) * (1 - 0.025 * det)})`, transformOrigin: "50% 0", filter: det > 0 ? `blur(${det * 6}px)` : undefined }}>
        {cur > 0 && f - SEG[cur].at < 12 && win(cur - 1, 1)}
        {win(cur, cur === 0 ? 1 : prog(f, SEG[cur].at, SEG[cur].at + 10))}
      </div>
      <div style={{ opacity: 1 - det }}>
        <Fonte t={TC} right style={{ bottom: 32 }}>{TXT.notaEM} · perfis de exemplo das próprias bancadas</Fonte>
      </div>
      {/* ícones que viajam até os cartões do MILP–MPC */}
      {f >= D0 && SEG.map((s, k) => {
        const q = prog(f, D0 + 4 + k * 4, D0 + 44 + k * 4, Easing.bezier(0.6, 0, 0.2, 1));
        const x0 = ICON_X, y0 = ICON_Y0 + PITCH * k, x1 = 142, y1 = 214 + s.milp * 112 + 21;
        const sz = ICON + (54 - ICON) * q;
        const lift = Math.sin(q * Math.PI) * 30; // arco suave
        const off = s.res === "therm";
        return (
          <div key={s.b} style={{ position: "absolute", left: x0 + (x1 - x0) * q + lift * 0.6, top: y0 + (y1 - y0) * q, width: 54, height: 54, transform: `scale(${sz / 54})`, transformOrigin: "0 0", opacity: Math.min(1, (f - D0) / 6) * (off ? 1 - 0.45 * q : 1), zIndex: 10 }}>
            <ResIcon id={s.res} size={54} variant={off ? "tint" : "solid"} />
          </div>
        );
      })}
      {/* nexo: por isso, um otimizador */}
      <div style={{ position: "absolute", left: 640, right: 100, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <div style={{ position: "absolute", width: 1080, fontFamily: TC.font.display, fontSize: 66, fontWeight: 760, letterSpacing: "-0.035em", lineHeight: 1.12, color: TC.ink }}>
          <Words text="Por isso, o escopo foi ampliado ao desenvolvimento de um *otimizador*." d={NX} st={2.2} hl={TC.accent} out={NX_OUT} />
        </div>
      </div>
      {/* as fontes passam a conversar: linhas de energia até um núcleo que cresce e vira o cartão do EMS */}
      {f >= LN0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {SEG.map((sg, k) => {
            const y = 214 + sg.milp * 112 + 48, ty = CORE.y + CORE.h / 2 - 75 + sg.milp * 30;
            const on = sg.res !== "therm";
            const q = prog(f, LN0 + k * 4, LN0 + 30 + k * 4, Easing.bezier(0.45, 0, 0.2, 1));
            const d = `M196,${y} H500 C580,${y} ${CORE.x - 80},${ty} ${CORE.x},${ty}`;
            return (
              <g key={sg.b}>
                <path d={d} fill="none" stroke={on ? RES[sg.res].cor : "#C3C8D0"} strokeWidth={on ? 3 : 2} pathLength={1} strokeDasharray={on ? `${q} 1` : "0.006 0.012"} opacity={on ? 1 : q} strokeLinecap="round" />
                {on && q >= 1 && f < GROW + 40 && <path d={d} fill="none" stroke={RES[sg.res].cor} strokeWidth={9} pathLength={1} strokeDasharray="0.001 0.09" strokeDashoffset={-(f - LN0) * 0.012} strokeLinecap="round" />}
              </g>
            );
          })}
        </svg>
      )}
      {f >= LN0 + 10 && (() => {
        const pop = sp(f, fps, LN0 + 10, "snappy"), g = sp(f, fps, GROW, "smooth", 40);
        const w = mix(64, CORE.w, g), h = mix(64, CORE.h, g), cx = CORE.x + CORE.w / 2, cyy = CORE.y + CORE.h / 2;
        const pulse = g < 0.05 ? 1 + 0.12 * Math.sin((f - LN0) / 3) : 1;
        return (
          <div style={{ position: "absolute", left: cx - w / 2, top: cyy - h / 2, width: w, height: h, borderRadius: mix(32, TC.radius.l, g), background: TC.accent, boxShadow: `0 14px 44px ${TC.accent}50, 0 0 0 ${(1 - g) * 14 * pop}px ${TC.accent}22`,
            transform: `scale(${pop * pulse})`, overflow: "hidden", boxSizing: "border-box", padding: 34 * g }}>
            <div style={{ opacity: prog(f, GROW + 16, GROW + 34) }}>
              <Tile icon={Cpu} size={62} color="#fff" bg="rgba(255,255,255,0.14)" />
              <div style={{ fontFamily: TC.font.display, fontSize: 30, fontWeight: 780, letterSpacing: "-0.025em", color: "#fff", marginTop: 26, lineHeight: 1.1, whiteSpace: "nowrap" }}>EMS hierárquico</div>
              <div style={{ fontFamily: TC.font.display, fontSize: 30, fontWeight: 780, letterSpacing: "-0.025em", color: "rgba(255,255,255,0.62)", lineHeight: 1.1 }}>MILP–MPC</div>
              <div style={{ fontFamily: TC.font.text, fontSize: 17, color: "rgba(255,255,255,0.75)", marginTop: 14, whiteSpace: "nowrap" }}>representação energética comum</div>
            </div>
          </div>
        );
      })()}
      <div style={{ opacity: cOp }}><Cursor x={cx - 2} y={cy - 2} press={press(f, EM_CLIQUES)} /></div>
    </Stage>
  );
};
