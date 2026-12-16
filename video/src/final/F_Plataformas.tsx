// Blocos 05–06: Energy Multimodel (C) e EMS hierárquico MILP–MPC (C).
import React from "react";
import { Cpu, Home, ShieldCheck, Coins, Network, ArrowRight } from "lucide-react";
import { RES, ResId } from "../design/tokens";
import { Stage } from "../design/Stage";
import { Label } from "../design/Type";
import { ResIcon, Tile } from "../design/Icons";
import { Pill } from "../design/Surface";
import { EMWindow } from "../design/EMApp";
import { enter, prog } from "../design/motion";
import { TXT } from "../content";
import { TC, M, useE, Widget, HeadC, Fonte } from "./kit";
import { Words } from "./motion2";

/* ================================================================== 04 · Energy Multimodel (C) */
export const F08_EnergyMultimodel: React.FC = () => {
  const { e, f } = useE();
  const w = e(6, "smooth");
  return (
    <Stage t={TC}>
      <HeadC n="04" cap="Energy Multimodel" title="A primeira plataforma" sub="uma bancada de modelagem por recurso" />
      <div style={{ position: "absolute", right: M, top: 128, ...enter(e(8)) }}>
        <Pill t={TC} size={17} bg="#fff" color={TC.ink2} style={{ boxShadow: TC.shadow.s }}>Simulação independente por recurso · ainda sem coordenação conjunta</Pill>
      </div>
      <div style={{ position: "absolute", left: M, top: 214, opacity: Math.min(1, w * 1.5), transform: `translateY(${(1 - w) * 70}px) scale(${0.96 + 0.04 * w})`, transformOrigin: "50% 0" }}>
        <EMWindow t={TC} bench="solar" w={1680} h={772} p={Math.min(1, Math.max(0, (f - 16) / 70))} big sidebarW={300} id="f-em" style={{ borderRadius: 34 }} />
      </div>
      <Fonte t={TC} right style={{ bottom: 32 }}>{TXT.notaEM} · curvas digitalizadas da bancada Solar</Fonte>
    </Stage>
  );
};

/* ================================================================== 05 · MILP–MPC (C) */
const RECS: { id: ResId; nome: string; nota: string; on: boolean }[] = [
  { id: "pv", nome: "Fotovoltaica", nota: "potencial do modelo físico", on: true },
  { id: "wind", nome: "Eólica", nota: "potencial do modelo físico", on: true },
  { id: "bat", nome: "Bateria", nota: "até dois bancos", on: true },
  { id: "h2", nome: "PEMFC · H₂", nota: "curva do modelo estacionário", on: true },
  { id: "grid", nome: "Rede (PCC)", nota: "tarifa declarada", on: true },
  { id: "therm", nome: "Térmica", nota: "modelo disponível · não conectado", on: false },
];

export const F09_MILP: React.FC<{ film?: boolean }> = ({ film = false }) => {
  const { e, f } = useE();
  const Y0 = 214, RW = 380, RH = 96, RG = 16;
  const core = { x: 640, y: 380, w: 320, h: 300 };
  const cy = core.y + core.h / 2;
  const HX = 1020;
  const wire = prog(f, 20, 56);
  const objs = [
    { i: Home, l: "Atendimento à demanda" },
    { i: ShieldCheck, l: "Restrições operacionais" },
    { i: Coins, l: "Minimização de custo" },
    { i: Network, l: "Coordenação dos recursos" },
  ];
  return (
    <Stage t={TC}>
      <HeadC n="05" cap="Gerenciamento energético" title="EMS hierárquico MILP–MPC" sub="das bancadas a recursos coordenados" d={film ? 22 : 0} />
      {film && f < 40 && (
        <div style={{ position: "absolute", left: M, top: 104, whiteSpace: "nowrap", fontFamily: TC.font.display, fontSize: 52, fontWeight: 780, letterSpacing: "-0.035em", lineHeight: 1.1 }}>
          <Words text="*otimizador*" d={-40} hl={TC.accent} out={20} />
        </div>
      )}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {RECS.map((r, i) => {
          const y = Y0 + i * (RH + RG) + RH / 2, x1 = M + RW, x2 = core.x;
          const ty = cy - 75 + i * 30;
          const d = `M${x1},${y} C${x1 + 80},${y} ${x2 - 80},${ty} ${x2},${ty}`;
          return <path key={r.id} d={d} fill="none" stroke={r.on ? RES[r.id].cor : "#C3C8D0"} strokeWidth={r.on ? 3 : 2} strokeDasharray={r.on ? `${wire * 500} 500` : "4 7"} strokeLinecap="round" />;
        })}
        <path d={`M${core.x + core.w},${cy} L${HX},${cy}`} stroke={TC.accent} strokeWidth={3} strokeDasharray={`${prog(f, 40, 60) * 200} 200`} strokeLinecap="round" />
      </svg>
      {RECS.map((r, i) => (
        <Widget key={r.id} x={M} y={Y0 + i * (RH + RG)} w={RW} h={RH} d={6 + i * 2} pad={0} r={26} bg={r.on ? "#fff" : "#F3F4F7"}
          style={{ display: "flex", alignItems: "center", gap: 18, padding: "0 22px", boxShadow: r.on ? TC.shadow.s : "none" }}>
          <ResIcon id={r.id} size={54} variant={r.on ? "solid" : "tint"} style={{ opacity: r.on ? 1 : 0.55 }} />
          <div>
            <div style={{ fontFamily: TC.font.display, fontSize: 23, fontWeight: 740, color: r.on ? TC.ink : TC.ink3, letterSpacing: "-0.02em" }}>{r.nome}</div>
            <Label t={TC} size={15.5} color={TC.ink3} style={{ marginTop: 2 }}>{r.nota}</Label>
          </div>
        </Widget>
      ))}
      <Widget x={core.x} y={core.y} w={core.w} h={core.h} d={18} bg={TC.accent} pad={34}>
        <Tile icon={Cpu} size={62} color="#fff" bg="rgba(255,255,255,0.14)" />
        <div style={{ fontFamily: TC.font.display, fontSize: 30, fontWeight: 780, letterSpacing: "-0.025em", color: "#fff", marginTop: 26, lineHeight: 1.1 }}>EMS hierárquico</div>
        <div style={{ fontFamily: TC.font.display, fontSize: 30, fontWeight: 780, letterSpacing: "-0.025em", color: "rgba(255,255,255,0.62)", lineHeight: 1.1 }}>MILP–MPC</div>
        <div style={{ fontFamily: TC.font.text, fontSize: 17, color: "rgba(255,255,255,0.75)", marginTop: 14 }}>representação energética comum</div>
      </Widget>
      <Widget x={HX} y={Y0} w={1800 - HX} h={500} d={24} pad={34}>
        <Horizonte W={1800 - HX - 68} />
      </Widget>
      <Widget x={HX} y={Y0 + 524} w={1800 - HX} h={132} d={100} pad={26} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", rowGap: 14, columnGap: 20 }}>
        {objs.map((o) => (
          <div key={o.l} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Tile icon={o.i} size={40} color={TC.accent} bg="#E6EDF7" />
            <div style={{ fontFamily: TC.font.text, fontSize: 19, fontWeight: 600, color: TC.ink }}>{o.l}</div>
          </div>
        ))}
      </Widget>
      {/* atribuição: EMS anterior (Marília) → contribuição própria */}
      <div style={{ position: "absolute", left: M, top: 908, display: "flex", alignItems: "center", gap: 16, ...enter(e(150)) }}>
        <Pill t={TC} size={18} bg="#E4E7EC" color={TC.ink2}>EMS anterior com metaheurísticas · desenvolvido por Marília</Pill>
        <ArrowRight size={24} color={TC.ink3} strokeWidth={2.2} />
        <Pill t={TC} size={18} bg={TC.accent} color="#fff">EMS hierárquico MILP–MPC · contribuição própria</Pill>
      </div>
      <Fonte t={TC} right style={{ bottom: 40 }}>Esquema conceitual · sem escala · sem equações</Fonte>
    </Stage>
  );
};

/** Planejamento longo → sinal de valor futuro → MPC de janelas sucessivas → despacho coordenado (conceitual). */
const Horizonte: React.FC<{ W: number }> = ({ W }) => {
  const { f } = useE();
  const N = 24, cw = W / N, win = 6;
  const k = Math.min(17, Math.max(2, Math.floor((f - 60) / 20)));
  const p = prog(f, 34, 90);
  const stack = (i: number): [ResId, number][] => {
    const sol = Math.max(0, Math.sin(((i - 5) / 14) * Math.PI)) * 0.62;
    const bat = i > 15 ? 0.22 : i < 5 ? 0.1 : 0;
    const h2 = i > 17 ? 0.14 : 0;
    const grid = Math.max(0.06, 0.78 - sol - bat - h2);
    return [["grid", grid], ["pv", sol], ["bat", bat], ["h2", h2]];
  };
  const Row: React.FC<{ n: number; label: string; children: React.ReactNode }> = ({ n, label, children }) => (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <div style={{ width: 24, height: 24, borderRadius: 12, background: TC.accent, color: "#fff", fontFamily: TC.font.display, fontSize: 13, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
        <Label t={TC} size={17} weight={650} color={TC.ink}>{label}</Label>
      </div>
      {children}
    </div>
  );
  return (
    <div>
      <Row n={1} label="Planejamento de horizonte ampliado">
        <div style={{ height: 22, borderRadius: 8, background: "#E8EEF9", position: "relative" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${p * 100}%`, borderRadius: 8, background: "rgba(14,76,146,0.28)" }} />
        </div>
      </Row>
      <Row n={2} label="Sinal de valor futuro">
        <div style={{ height: 24, position: "relative" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 11, height: 2, background: TC.hair }} />
          <div style={{ position: "absolute", left: (k + win) * cw - 10, top: 2, width: 20, height: 20, transform: "rotate(45deg)", borderRadius: 4, background: TC.accent }} />
          <Label t={TC} size={15} color={TC.ink2} style={{ position: "absolute", left: (k + win) * cw + 22, top: 2, whiteSpace: "nowrap" }}>valor no fim da janela</Label>
        </div>
      </Row>
      <Row n={3} label="MPC · decisões sucessivas">
        <div style={{ height: 3 * 16 + 2 * 6, position: "relative" }}>
          {[k - 2, k - 1, k].map((s, j) => (
            <div key={s} style={{ position: "absolute", left: s * cw, top: j * 22, width: win * cw, height: 16, borderRadius: 6, opacity: j === 2 ? 1 : 0.45, border: `1.5px solid ${TC.accent}`, background: "rgba(14,76,146,0.06)", boxSizing: "border-box", overflow: "hidden" }}>
              <div style={{ width: cw, height: "100%", background: TC.accent }} />
            </div>
          ))}
        </div>
      </Row>
      <Row n={4} label="Despacho coordenado">
        <svg width={W} height={96}>
          {Array.from({ length: N }).map((_, i) => {
            let y = 96;
            return (
              <g key={i} opacity={i <= k ? 1 : 0.18}>
                {stack(i).map(([r, v]) => { const h = v * 96; y -= h; return h > 0.5 ? <rect key={r} x={i * cw + 3} y={y} width={cw - 6} height={h} fill={RES[r].cor} rx={2} /> : null; })}
              </g>
            );
          })}
        </svg>
        <div style={{ display: "flex", gap: 20, marginTop: 10 }}>
          {(["grid", "pv", "bat", "h2"] as ResId[]).map((r) => (
            <div key={r} style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: TC.font.text, fontSize: 15, color: TC.ink2 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: RES[r].cor }} />{r === "h2" ? "PEMFC" : RES[r].nome}
            </div>
          ))}
          <div style={{ flex: 1 }} />
          <Label t={TC} size={14} color={TC.ink3}>proporções ilustrativas</Label>
        </div>
      </Row>
    </div>
  );
};
