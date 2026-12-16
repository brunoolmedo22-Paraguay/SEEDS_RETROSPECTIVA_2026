// Blocos 02–04a: Objetivos (C), Fundamentação científica (B), Desenvolvimento computacional (C).
import React from "react";
import { AppWindow, Code2, Plus, SlidersHorizontal, Ship, ArrowRight } from "lucide-react";
import { RES, ResId } from "../design/tokens";
import { Stage } from "../design/Stage";
import { Overline, Label, Body, Title } from "../design/Type";
import { ResIcon, Tile } from "../design/Icons";
import { Pill } from "../design/Surface";
import { enter } from "../design/motion";
import { TA, TB, TC, M, useE, Widget, HeadC, RuleB, Fonte } from "./kit";
import { Glyph, Tech } from "./Glyphs";

/* ================================================================== 02 · Objetivos (C) */
const IconCol: React.FC<{ ids: ResId[]; label: string; nomes: string[] }> = ({ ids, label, nomes }) => (
  <div style={{ flex: 1, background: TC.surface2, borderRadius: 24, padding: "22px 24px", boxSizing: "border-box" }}>
    <Label t={TC} size={16} weight={650} color={TC.ink3} style={{ letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</Label>
    <div style={{ display: "flex", gap: 22, marginTop: 18 }}>
      {ids.map((id, i) => (
        <div key={id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <ResIcon id={id} size={68} variant="solid" />
          <Label t={TC} size={17} weight={600} color={TC.ink}>{nomes[i]}</Label>
        </div>
      ))}
    </div>
  </div>
);

export const F02_Objetivos: React.FC = () => {
  const { e } = useE();
  const Y = 222, H1 = 466, W1 = 828;
  const amp = [
    { i: Code2, t: "Python", s: "implementação modular" },
    { r: ["wind", "therm"] as ResId[], t: "Eólica e térmica", s: "novos recursos modelados" },
    { i: Ship, t: "Rede e sistemas isolados", s: "conectados e isolados" },
    { i: SlidersHorizontal, t: "Parametrização", s: "ferramentas de identificação" },
    { i: AppWindow, t: "Plataformas", s: "Energy Multimodel · SEEDS" },
  ];
  const tw = (1680 - 4 * 24) / 5;
  return (
    <Stage t={TC}>
      <HeadC n="01" cap="Objetivos" title="Do escopo original à ampliação" />
      <Widget x={M} y={Y} w={W1} h={H1} d={4} pad={44}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Label t={TC} size={18} weight={650} color={TC.ink3}>Escopo original</Label>
          <Pill t={TC} size={15} bg={TC.surface2} color={TC.ink2}>MATLAB / Simulink · ambiente previsto</Pill>
        </div>
        <div style={{ fontFamily: TC.font.display, fontSize: 38, fontWeight: 760, letterSpacing: "-0.03em", lineHeight: 1.12, color: TC.ink, marginTop: 14 }}>
          Modelar e implementar recursos energéticos para simular o gerenciamento de energia
        </div>
        <div style={{ display: "flex", gap: 18, marginTop: 30 }}>
          <IconCol ids={["pv"]} label="Não despacháveis" nomes={["Fotovoltaica"]} />
          <IconCol ids={["bat", "h2"]} label="Despacháveis" nomes={["Bateria", "PEMFC"]} />
        </div>
      </Widget>
      {/* conector "+" */}
      <div style={{ position: "absolute", left: M + W1 - 14, top: Y + H1 / 2 - 26, width: 52, height: 52, borderRadius: 26, background: "#fff", boxShadow: TC.shadow.m, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 3, ...enter(e(28)) }}>
        <Plus size={26} color={TC.accent} strokeWidth={2.6} />
      </div>
      <Widget x={M + W1 + 24} y={Y} w={W1} h={H1} d={36} bg={TC.accent} pad={44}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Label t={TC} size={18} weight={650} color="rgba(255,255,255,0.72)">Ampliação do escopo</Label>
          <Pill t={TC} size={15} bg="rgba(255,255,255,0.14)" color="#fff">Contribuição adicional</Pill>
        </div>
        <div style={{ fontFamily: TC.font.display, fontSize: 38, fontWeight: 760, letterSpacing: "-0.03em", lineHeight: 1.12, color: "#fff", marginTop: 14 }}>
          Otimizador / EMS hierárquico MILP–MPC
        </div>
        <div style={{ fontFamily: TC.font.text, fontSize: 23, lineHeight: 1.4, color: "rgba(255,255,255,0.8)", marginTop: 12, maxWidth: 680 }}>
          Determina o despacho ótimo dos recursos da configuração de microrrede.
        </div>
        <HierarquiaMini />
      </Widget>
      <Label t={TC} size={16} weight={650} color={TC.ink3} style={{ position: "absolute", left: M + 4, top: 712, letterSpacing: "0.06em", textTransform: "uppercase", ...enter(e(70)) }}>Ampliações ao longo do desenvolvimento</Label>
      {amp.map((a, i) => (
        <Widget key={a.t} x={M + i * (tw + 24)} y={746} w={tw} h={208} d={80 + i * 10} pad={30}>
          <div style={{ display: "flex", gap: 8 }}>
            {a.r ? a.r.map((r) => <ResIcon key={r} id={r} size={54} variant="tint" />) : <Tile icon={a.i!} size={54} color={TC.accent} bg="#E6EDF7" />}
          </div>
          <div style={{ fontFamily: TC.font.display, fontSize: 25, fontWeight: 740, letterSpacing: "-0.02em", color: TC.ink, marginTop: 22, lineHeight: 1.15 }}>{a.t}</div>
          <Label t={TC} size={17} style={{ marginTop: 6 }}>{a.s}</Label>
        </Widget>
      ))}
      <Fonte t={TC} right style={{ bottom: 30 }}>Fonte: matriz de resultados do projeto (ABNT v5)</Fonte>
    </Stage>
  );
};

/** Pictograma conceitual da hierarquia: plano longo → janelas MPC → despacho (linhas brancas, sem escala). */
const HierarquiaMini: React.FC = () => {
  const { f } = useE();
  const W = 740, N = 24, cw = W / N;
  const k = Math.min(9, Math.max(0, Math.floor((f - 60) / 9)));
  return (
    <svg width={W} height={150} style={{ position: "absolute", left: 44, bottom: 40 }}>
      <rect x={0} y={0} width={W} height={14} rx={7} fill="rgba(255,255,255,0.18)" />
      <rect x={0} y={0} width={W * 0.62} height={14} rx={7} fill="rgba(255,255,255,0.4)" />
      {[0, 1, 2].map((j) => (
        <rect key={j} x={(k + j - 2) * cw + 1} y={30 + j * 18} width={6 * cw - 2} height={12} rx={5} fill="none" stroke="#fff" strokeOpacity={j === 2 ? 0.95 : 0.35} strokeWidth={1.6} />
      ))}
      {Array.from({ length: N }).map((_, i) => {
        const h = 26 + 30 * Math.abs(Math.sin(i / 3.6));
        return <rect key={i} x={i * cw + 3} y={150 - h} width={cw - 6} height={h} rx={3} fill="#fff" opacity={i <= k + 2 ? 0.9 : 0.22} />;
      })}
    </svg>
  );
};

/* ================================================================== 03 · Fundamentação (B) */
const COLS: { tech: Tech; res: ResId; nome: string; n: number }[] = [
  { tech: "pv", res: "pv", nome: "Fotovoltaica", n: 6 },
  { tech: "bat", res: "bat", nome: "Baterias", n: 6 },
  { tech: "wind", res: "wind", nome: "Eólica", n: 5 },
  { tech: "h2", res: "h2", nome: "PEMFC", n: 3 },
];
const ArticleCard: React.FC<{ tech: Tech; color: string; i: number; k: number }> = ({ tech, color, i, k }) => (
  <div style={{ width: 236, height: 82, background: "#fff", borderRadius: 10, boxShadow: "0 1px 2px rgba(0,0,0,0.05), 0 6px 18px rgba(20,24,32,0.07)", border: `1px solid ${TB.hair}`, display: "flex", gap: 12, padding: 10, boxSizing: "border-box",
    opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * 18}px)` }}>
    <div style={{ width: 62, height: 62, borderRadius: 7, background: "#F6F5F1", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <Glyph tech={tech} w={46} h={40} color={color} sw={2.2} axes="#C9C6BE" />
    </div>
    <div style={{ flex: 1, paddingTop: 4 }}>
      {[92, 100, 74].map((w, j) => <div key={j} style={{ height: 6, width: `${w - ((i * 13 + j * 7) % 18)}%`, background: j === 0 ? "#CFCBC2" : "#E6E3DC", borderRadius: 3, marginBottom: 8 }} />)}
      <div style={{ fontFamily: TB.font.text, fontSize: 12.5, fontWeight: 600, color: TB.ink3 }}>{i % 2 ? "semiempírico" : "físico"}</div>
    </div>
  </div>
);

export const F03_Fundamentacao: React.FC = () => {
  const { e, f } = useE();
  const X0 = 760, CW = 236, G = 34;
  return (
    <Stage t={TB}>
      <Overline t={TB} color={TB.accent} style={{ position: "absolute", left: M, top: 100, ...enter(e(0)) }}>02 · Fundamentação científica</Overline>
      <RuleB x={M} y={176} h={330} />
      <div style={{ position: "absolute", left: M + 48, top: 166, width: 520 }}>
        <Title t={TB} size={60} weight={760} style={{ lineHeight: 1.06, ...enter(e(4), 24, 10) }}>Modelos consolidados e uma lacuna</Title>
        <Body t={TB} size={25} style={{ marginTop: 26, ...enter(e(9)) }}>Abordagens físicas e semiempíricas, organizadas por tecnologia.</Body>
        <Body t={TB} size={25} style={{ marginTop: 18, ...enter(e(12)) }}>Para a PEMFC, faltavam modelos adequados à aplicação e reproduzíveis.</Body>
      </div>
      {/* chamadas da lacuna */}
      <div style={{ position: "absolute", left: M, top: 640, width: 560, display: "flex", flexDirection: "column", gap: 16 }}>
        {["Configuração do modelo de referência difícil de reproduzir", "Rastreabilidade paramétrica limitada"].map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 22px", borderRadius: 16, border: `2px dashed ${RES.h2.cor}`, background: "rgba(14,158,142,0.05)", ...enter(e(96 + i * 16), 16, 6) }}>
            <div style={{ width: 34, height: 34, borderRadius: 17, background: RES.h2.cor, color: "#fff", fontFamily: TB.font.display, fontWeight: 800, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
            <div style={{ fontFamily: TB.font.display, fontSize: 23, fontWeight: 650, color: TB.ink, letterSpacing: "-0.015em", lineHeight: 1.2 }}>{s}</div>
          </div>
        ))}
      </div>
      {/* colunas por tecnologia (densidade qualitativa) */}
      {COLS.map((c, ci) => {
        const x = X0 + ci * (CW + G);
        const gap = c.tech === "h2";
        return (
          <div key={c.tech} style={{ position: "absolute", left: x, top: 168, width: CW }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: 16, borderBottom: `1.5px solid ${TB.hair}`, ...enter(e(6 + ci * 2)) }}>
              <ResIcon id={c.res} size={44} variant="solid" />
              <div style={{ fontFamily: TB.font.display, fontSize: 24, fontWeight: 720, color: TB.ink, letterSpacing: "-0.02em" }}>{c.nome}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 20 }}>
              {Array.from({ length: c.n }).map((_, i) => <ArticleCard key={i} tech={c.tech} color={RES[c.res].cor} i={i + ci} k={e(12 + ci * 6 + i * 4)} />)}
              {gap && [0, 1].map((j) => (
                <div key={j} style={{ width: CW, height: 82, borderRadius: 10, border: `2px dashed ${RES.h2.cor}`, display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", background: "rgba(14,158,142,0.04)", opacity: Math.min(1, e(92 + j * 16) * 1.3) }}>
                  <div style={{ width: 34, height: 34, borderRadius: 17, background: RES.h2.cor, color: "#fff", fontFamily: TB.font.display, fontWeight: 800, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>{j + 1}</div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      <Label t={TB} size={15} color={TB.ink3} style={{ position: "absolute", left: X0, top: 880, opacity: Math.min(1, Math.max(0, (f - 120) / 30)) }}>
        Representação qualitativa · sem contagem de publicações · curvas típicas sem escala
      </Label>
    </Stage>
  );
};

/* ================================================================== 04a · Desenvolvimento computacional (C) */
type Tok = [string, string];
const K = "#9B2FAE", S = "#2E7D32", N = "#B4540A", Cm = "#8A8F98", D = "#1D1F24", F = "#1F5FA8";
const CODE: Tok[][] = [
  [["# simulação ilustrativa de recursos energéticos", Cm]],
  [["from ", K], ["recursos ", D], ["import ", K], ["Fotovoltaica, Bateria, Eolica, PEMFC", D]],
  [],
  [["recursos ", D], ["= ", D], ["[", D]],
  [["    Fotovoltaica", F], ["(modelo=", D], ['"um_diodo"', S], ["),", D]],
  [["    Bateria", F], ["(modelo=", D], ['"circuito_2RC"', S], ["),", D]],
  [["    Eolica", F], ["(curva=", D], ['"catalogo"', S], ["),", D]],
  [["    PEMFC", F], ["(modelo=", D], ['"eletroquimico"', S], ["),", D]],
  [["]", D]],
  [],
  [["for ", K], ["recurso ", D], ["in ", K], ["recursos:", D]],
  [["    serie ", D], ["= ", D], ["recurso.", D], ["simular", F], ["(perfil, passo=", D], ["60", N], [")", D]],
  [["    painel.", D], ["adicionar", F], ["(recurso.nome, serie)", D]],
];

export const F04_Computacional: React.FC = () => {
  const { e, f } = useE();
  const total = CODE.reduce((a, l) => a + l.reduce((b, t) => b + t[0].length, 0) + 1, 0);
  const typed = Math.min(total, Math.max(0, (f - 24) * 4));
  let left = typed;
  const Y = 214, HH = 712;
  const curves: { tech: Tech; res: ResId; nome: string; eixo: string }[] = [
    { tech: "pv", res: "pv", nome: "Fotovoltaica", eixo: "corrente × tensão" },
    { tech: "bat", res: "bat", nome: "Bateria", eixo: "tensão × carga extraída" },
    { tech: "wind", res: "wind", nome: "Eólica", eixo: "potência × vento" },
    { tech: "h2", res: "h2", nome: "PEMFC", eixo: "tensão × corrente" },
  ];
  return (
    <Stage t={TC}>
      <HeadC n="03" cap="Desenvolvimento computacional" title="De MATLAB/Simulink a Python" />
      {/* Simulink estilizado */}
      <Widget x={M} y={Y} w={400} h={HH} d={4} pad={36}>
        <Label t={TC} size={18} weight={650} color={TC.ink3}>Ambiente previsto</Label>
        <div style={{ fontFamily: TC.font.display, fontSize: 32, fontWeight: 760, letterSpacing: "-0.025em", color: TC.ink, marginTop: 8 }}>MATLAB / Simulink</div>
        <svg width={328} height={420} style={{ marginTop: 34 }}>
          {[0, 1, 2].map((row) => {
            const y = 20 + row * 140, cols = ["#8A919C", RES[(["pv", "bat", "h2"] as ResId[])[row]].cor, "#8A919C"];
            return (
              <g key={row}>
                {[0, 1, 2].map((c) => (
                  <g key={c}>
                    <rect x={c * 120} y={y} width={88} height={64} rx={10} fill={c === 1 ? "#fff" : TC.surface2} stroke={cols[c]} strokeWidth={c === 1 ? 2.6 : 1.6} />
                    {c === 1 && <foreignObject x={c * 120 + 16} y={y + 8} width={56} height={48}><Glyph tech={(["pv", "bat", "h2"] as Tech[])[row]} w={56} h={46} color={cols[1]} sw={2.4} /></foreignObject>}
                    {c < 2 && <path d={`M${c * 120 + 88},${y + 32} H${c * 120 + 116}`} stroke="#8A919C" strokeWidth={1.8} markerEnd="url(#arr)" />}
                  </g>
                ))}
              </g>
            );
          })}
          <defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8A919C" /></marker></defs>
        </svg>
        <div style={{ position: "absolute", left: 36, right: 36, bottom: 34, display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", borderRadius: 16, background: "#E6EDF7" }}>
          <ArrowRight size={22} color={TC.accent} strokeWidth={2.4} />
          <Label t={TC} size={18} weight={600} color={TC.accent}>Implementação migrada para Python</Label>
        </div>
      </Widget>
      {/* editor */}
      <Widget x={M + 424} y={Y} w={720} h={HH} d={8} pad={0} style={{ background: "#FBFBFC" }}>
        <div style={{ height: 58, display: "flex", alignItems: "center", gap: 9, padding: "0 22px", borderBottom: `1px solid ${TC.hair}`, background: "#F2F3F6" }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />)}
          <div style={{ marginLeft: 18, padding: "7px 16px", borderRadius: 9, background: "#fff", fontFamily: TC.font.mono, fontSize: 15, color: TC.ink, boxShadow: "0 1px 2px rgba(0,0,0,0.06)" }}>simulacao.py</div>
          <div style={{ flex: 1 }} />
          <Pill t={TC} size={14} bg="#FFF4DD" color="#8A5A00">código ilustrativo</Pill>
        </div>
        <div style={{ padding: "26px 0", fontFamily: TC.font.mono, fontSize: 18, lineHeight: 1.8 }}>
          {CODE.map((line, li) => {
            const chars = line.reduce((a, t) => a + t[0].length, 0) + 1;
            const show = Math.max(0, Math.min(chars, left)); left -= chars;
            let rem = show;
            return (
              <div key={li} style={{ display: "flex", whiteSpace: "pre" }}>
                <div style={{ width: 62, textAlign: "right", paddingRight: 22, color: "#B5BAC3", flexShrink: 0 }}>{li + 1}</div>
                <div>
                  {line.map(([s, c], ti) => { const v = s.slice(0, Math.max(0, rem)); rem -= s.length; return <span key={ti} style={{ color: c }}>{v}</span>; })}
                  {show > 0 && show < chars && <span style={{ display: "inline-block", width: 2, height: 22, background: TC.accent, verticalAlign: "middle", marginLeft: 1 }} />}
                </div>
              </div>
            );
          })}
        </div>
      </Widget>
      {/* curvas */}
      {curves.map((c, i) => {
        const w = (1680 - 424 - 720 - 24 - 24) / 2, h = (HH - 24) / 2;
        const x = M + 424 + 720 + 24 + (i % 2) * (w + 24), y = Y + Math.floor(i / 2) * (h + 24);
        return (
          <Widget key={c.tech} x={x} y={y} w={w} h={h} d={14 + i * 3} pad={26}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <ResIcon id={c.res} size={40} variant="tint" />
              <div style={{ fontFamily: TC.font.display, fontSize: 22, fontWeight: 740, color: TC.ink, letterSpacing: "-0.02em" }}>{c.nome}</div>
            </div>
            <div style={{ marginTop: 26 }}>
              <Glyph tech={c.tech} w={w - 52} h={h - 148} color={RES[c.res].cor} sw={3.4} axes="#C3C8D0" area reveal={Math.min(1, Math.max(0, (f - 120 - i * 18) / 50))} />
            </div>
            <Label t={TC} size={14.5} color={TC.ink3} style={{ marginTop: 12 }}>{c.eixo}</Label>
          </Widget>
        );
      })}
      <Fonte t={TC} right style={{ bottom: 40 }}>Código e curvas ilustrativos · o código científico original não é exibido</Fonte>
    </Stage>
  );
};

export { TA };
