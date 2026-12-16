// Blocos 01–02 (revisão do filme): capa (A), objetivos contados em sequência (C) e o que a literatura oferece (B).
// Cada cena conta a ideia em vez de montar o slide: o elemento principal aparece grande, é explicado e só então
// encolhe até o seu lugar, abrindo espaço para o próximo.
import React from "react";
import { AbsoluteFill } from "remotion";
import { AppWindow, Code2, Plus, SlidersHorizontal, Ship, Target } from "lucide-react";
import { RES, ResId } from "../design/tokens";
import { Stage } from "../design/Stage";
import { Overline, Label, Body } from "../design/Type";
import { ResIcon, Tile } from "../design/Icons";
import { Pill, Glass } from "../design/Surface";
import { LogoRow } from "../design/Logos";
import { enter, sp, mix, prog } from "../design/motion";
import { TXT } from "../content";
import { TA, TB, TC, M, useE, Widget, HeadC, RuleB, Fonte } from "./kit";
import { Words, GRAD, gradText, place } from "./motion2";
import { Glyph, Tech } from "./Glyphs";

/* ================================================================== 01 · Capa (A) — 7 s */
/** Nome em destaque: entra em preto e ganha a cor do gradiente da esquerda para a direita, crescendo levemente. */
const NomeCor: React.FC<{ size: number; d: number; weight?: number }> = ({ size, d, weight = 740 }) => {
  const { e, f } = useE();
  const k = e(d, "smooth");
  const p = prog(f, d + 26, d + 74, (x) => x * x * (3 - 2 * x));
  const st: React.CSSProperties = { fontFamily: TA.font.display, fontSize: size, fontWeight: weight, letterSpacing: "-0.035em", lineHeight: 1.08, whiteSpace: "nowrap" };
  return (
    <div style={{ position: "relative", display: "inline-block", opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * 24}px) scale(${0.92 + 0.08 * (0.4 * k + 0.6 * p)})`, filter: k < 1 ? `blur(${(1 - k) * 10}px)` : undefined }}>
      <div style={{ ...st, color: TA.ink }}>{TXT.nome}</div>
      <div style={{ ...st, ...gradText(GRAD), position: "absolute", inset: 0, clipPath: `inset(-20% ${(1 - p) * 100}% -20% 0)` }}>{TXT.nome}</div>
    </div>
  );
};

export const F01_Capa: React.FC<{ nomeV?: number }> = ({ nomeV = 0 }) => {
  const { e, f } = useE();
  const t = TA;
  if (nomeV) return <CapaNome v={nomeV} />;
  return (
    <Stage t={t}>
      <AbsoluteFill style={{ alignItems: "center", textAlign: "center" }}>
        <Overline t={t} style={{ marginTop: 196, ...enter(e(0)) }}>{TXT.time} · {TXT.projeto}</Overline>
        <div style={{ fontFamily: t.font.display, fontSize: 108, fontWeight: 700, letterSpacing: "-0.045em", lineHeight: 1.04, color: t.ink, marginTop: 30 }}>
          <Words text="Retrospectiva de" d={3} st={3} />
          <br />
          <Words text="desenvolvimentos" d={9} st={3} />{" "}
          <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", padding: "0.06em 0.04em 0.16em", margin: "-0.06em -0.04em -0.16em" }}>
            <span style={{ display: "inline-block", ...gradText(GRAD), backgroundSize: "220% 100%", backgroundPosition: `${mix(100, 0, Math.min(1, f / 110))}% 0`, transform: `translateY(${(1 - e(14, "smooth")) * 105}%)`, filter: e(14, "smooth") < 0.98 ? `blur(${(1 - e(14, "smooth")) * 6}px)` : undefined }}>{TXT.ano}</span>
          </span>
        </div>
        <Body t={t} size={25} style={{ marginTop: 38, maxWidth: 1180, ...enter(e(20)) }}>{TXT.tituloProjeto}</Body>
        <div style={{ marginTop: 40, display: "flex", gap: 14, alignItems: "center", ...enter(e(26)) }}>
          <div style={{ fontSize: 28, fontWeight: 620, color: t.ink, letterSpacing: "-0.02em" }}>{TXT.nome}</div>
          <div style={{ width: 5, height: 5, borderRadius: 3, background: t.ink3, margin: "0 8px" }} />
          <div style={{ fontSize: 28, fontWeight: 450, color: t.ink2, letterSpacing: "-0.015em" }}>{TXT.cnpq}</div>
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, display: "flex", justifyContent: "center", ...enter(e(28), 20, 8) }}>
        <Glass t={t} r={40} thick style={{ padding: "16px 26px" }}>
          <LogoRow t={t} variant="bare" bw={262} bh={160} gap={6} fill={0.74} reveal={[0, 1, 2, 3, 4, 5].map((i) => e(30 + i * 2.5))} />
        </Glass>
      </div>
    </Stage>
  );
};

/** Variantes da capa com o nome em destaque (propostas v5). */
const CapaNome: React.FC<{ v: number }> = ({ v }) => {
  const { e, f } = useE();
  const t = TA;
  const big = v === 2;
  const ano = (
    <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", padding: "0.06em 0.04em 0.16em", margin: "-0.06em -0.04em -0.16em" }}>
      <span style={{ display: "inline-block", ...gradText(GRAD), backgroundSize: "220% 100%", backgroundPosition: `${mix(100, 0, Math.min(1, f / 110))}% 0`, transform: `translateY(${(1 - e(14, "smooth")) * 105}%)` }}>{TXT.ano}</span>
    </span>
  );
  return (
    <Stage t={t}>
      <AbsoluteFill style={{ alignItems: "center", textAlign: "center" }}>
        <Overline t={t} style={{ marginTop: big ? 150 : 170, ...enter(e(0)) }}>{TXT.time} · {TXT.projeto}</Overline>
        <div style={{ fontFamily: t.font.display, fontSize: big ? 88 : 100, fontWeight: 700, letterSpacing: "-0.045em", lineHeight: 1.04, color: t.ink, marginTop: 26 }}>
          <Words text="Retrospectiva de" d={3} st={3} />
          {big ? " " : <br />}
          <Words text="desenvolvimentos" d={9} st={3} />{" "}{ano}
        </div>
        {big ? (
          <>
            <div style={{ marginTop: 46 }}><NomeCor size={92} d={22} weight={780} /></div>
            <Body t={t} size={24} style={{ marginTop: 30, maxWidth: 1180, ...enter(e(40)) }}>{TXT.tituloProjeto}</Body>
            <div style={{ fontSize: 22, fontWeight: 450, color: t.ink2, marginTop: 14, ...enter(e(46)) }}>{TXT.cnpq}</div>
          </>
        ) : (
          <>
            <Body t={t} size={24} style={{ marginTop: 30, maxWidth: 1180, ...enter(e(20)) }}>{TXT.tituloProjeto}</Body>
            <div style={{ marginTop: 34 }}><NomeCor size={60} d={24} /></div>
            <div style={{ fontSize: 22, fontWeight: 450, color: t.ink2, marginTop: 12, ...enter(e(34)) }}>{TXT.cnpq}</div>
          </>
        )}
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 60, display: "flex", justifyContent: "center", ...enter(e(28), 20, 8) }}>
        <Glass t={t} r={40} thick style={{ padding: "14px 24px" }}>
          <LogoRow t={t} variant="bare" bw={big ? 220 : 236} bh={big ? 130 : 140} gap={6} fill={0.74} reveal={[0, 1, 2, 3, 4, 5].map((i) => e(30 + i * 2.5))} />
        </Glass>
      </div>
    </Stage>
  );
};

/* ================================================================== 02 · Objetivos (C) — contados em sequência */
const IconCol: React.FC<{ ids: ResId[]; label: string; nomes: string[]; d: number }> = ({ ids, label, nomes, d }) => {
  const { e } = useE();
  return (
    <div style={{ flex: 1, background: TC.surface2, borderRadius: 24, padding: "22px 24px", boxSizing: "border-box" }}>
      <Label t={TC} size={16} weight={650} color={TC.ink3} style={{ letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</Label>
      <div style={{ display: "flex", gap: 22, marginTop: 18 }}>
        {ids.map((id, i) => {
          const k = e(d + i * 5, "gentle");
          return (
            <div key={id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * 16}px) scale(${0.8 + 0.2 * k})` }}>
              <ResIcon id={id} size={68} variant="solid" />
              <Label t={TC} size={17} weight={600} color={TC.ink}>{nomes[i]}</Label>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Pictograma conceitual da hierarquia: plano longo → janelas MPC → despacho (linhas brancas, sem escala). */
const HierarquiaMini: React.FC<{ d: number }> = ({ d }) => {
  const { f } = useE();
  const W = 740, N = 24, cw = W / N;
  const k = Math.min(9, Math.max(0, Math.floor((f - d) / 9)));
  const g = Math.min(1, Math.max(0, (f - d + 20) / 30));
  return (
    <svg width={W} height={150} style={{ position: "absolute", left: 44, bottom: 40, opacity: g }}>
      <rect x={0} y={0} width={W} height={14} rx={7} fill="rgba(255,255,255,0.18)" />
      <rect x={0} y={0} width={W * 0.62 * g} height={14} rx={7} fill="rgba(255,255,255,0.4)" />
      {[0, 1, 2].map((j) => (
        <rect key={j} x={(k + j - 2) * cw + 1} y={30 + j * 18} width={6 * cw - 2} height={12} rx={5} fill="none" stroke="#fff" strokeOpacity={j === 2 ? 0.95 : 0.35} strokeWidth={1.6} />
      ))}
      {Array.from({ length: N }).map((_, i) => {
        const h = (26 + 30 * Math.abs(Math.sin(i / 3.6))) * Math.min(1, Math.max(0, (f - d + 18 - i) / 14));
        return <rect key={i} x={i * cw + 3} y={150 - h} width={cw - 6} height={h} rx={3} fill="#fff" opacity={i <= k + 2 ? 0.9 : 0.22} />;
      })}
    </svg>
  );
};

const cardStyle = (bg: string): React.CSSProperties => ({
  borderRadius: TC.radius.l, background: bg, padding: 44, boxSizing: "border-box", overflow: "hidden",
  boxShadow: bg === "#fff" ? `${TC.shadow.m}` : `0 24px 60px ${bg}55`, border: bg === "#fff" ? `1px solid ${TC.hair}` : undefined,
});

export const F02_Objetivos: React.FC = () => {
  const { e, f, fps } = useE();
  const Y = 222, H1 = 466, W1 = 828;
  const s1 = { x: M, y: Y, w: W1, h: H1 }, s2 = { x: M + W1 + 24, y: Y, w: W1, h: H1 };
  const FOC = { cx: 960, cy: 512, s: 1.2 };
  // 1) escopo original em destaque → encolhe; 2) ampliação em destaque → encolhe; 3) ampliações ao longo do caminho
  const k1 = e(4, "smooth"), p1 = sp(f, fps, 134, "smooth");
  const k2 = e(154, "smooth"), p2 = sp(f, fps, 282, "smooth");
  const dim = k2 * (1 - p2);
  const amp = [
    { i: Code2, t: "Python", s: "implementação modular" },
    { r: ["wind", "therm"] as ResId[], t: "Eólica e térmica", s: "novos recursos modelados" },
    { i: Ship, t: "Rede e sistemas isolados", s: "conectados e isolados" },
    { i: SlidersHorizontal, t: "Parametrização", s: "ferramentas de identificação" },
    { i: AppWindow, t: "Plataformas", s: "Energy Multimodel · SEEDS" },
  ];
  const tw = (1680 - 4 * 24) / 5;
  const cap = (txt: string, show: number, y: number) => (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", opacity: show }}>
      <Overline t={TC} color={TC.accent}>{txt}</Overline>
    </div>
  );
  return (
    <Stage t={TC}>
      <HeadC n="01" cap="Objetivos" title="Do escopo original à ampliação" d={298} />
      {/* legendas de foco (somem quando o cartão vai para o lugar) */}
      {cap("O ponto de partida", Math.min(1, e(0) * 1.4) * (1 - Math.min(1, p1 * 2.5)), 196)}
      {cap("Ao longo do caminho, o escopo foi ampliado", Math.min(1, e(148) * 1.4) * (1 - Math.min(1, p2 * 2.5)), 196)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 848, display: "flex", justifyContent: "center", ...enter(e(44), 18, 8), opacity: Math.min(1, e(44) * 1.3) * (1 - Math.min(1, p1 * 2.5)) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 26px", borderRadius: 999, background: "#fff", boxShadow: TC.shadow.m }}>
          <Ship size={28} color={TC.accent} strokeWidth={2.2} />
          <div style={{ fontFamily: TC.font.text, fontSize: 25, color: TC.ink2 }}><b style={{ color: TC.ink }}>Por quê?</b> São a base para simular a embarcação movida a hidrogênio verde.</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 848, display: "flex", justifyContent: "center", ...enter(e(190), 18, 8), opacity: Math.min(1, e(190) * 1.3) * (1 - Math.min(1, p2 * 2.5)) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 26px", borderRadius: 999, background: "#fff", boxShadow: TC.shadow.m }}>
          <Target size={28} color={TC.accent} strokeWidth={2.2} />
          <div style={{ fontFamily: TC.font.text, fontSize: 25, color: TC.ink2 }}>Além de <b style={{ color: TC.ink }}>simular</b> os recursos, decidir <b style={{ color: TC.ink }}>como operá-los</b>.</div>
        </div>
      </div>
      {/* cartão 1 · escopo original */}
      <div style={{ ...place(p1, s1, FOC), zIndex: 2 }}>
        <div style={{ ...cardStyle("#fff"), width: "100%", height: "100%", opacity: Math.min(1, k1 * 1.4) * (1 - 0.5 * dim), filter: dim > 0.01 ? `blur(${dim * 3}px)` : k1 < 1 ? `blur(${(1 - k1) * 8}px)` : undefined, transform: `scale(${0.94 + 0.06 * k1})` }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Label t={TC} size={18} weight={650} color={TC.ink3}>Escopo original</Label>
            <div style={enter(e(30))}><Pill t={TC} size={15} bg={TC.surface2} color={TC.ink2}>MATLAB / Simulink · ambiente previsto</Pill></div>
          </div>
          <div style={{ fontFamily: TC.font.display, fontSize: 38, fontWeight: 760, letterSpacing: "-0.03em", lineHeight: 1.12, color: TC.ink, marginTop: 14 }}>
            <Words text="Modelar e implementar recursos energéticos para simular o gerenciamento de energia" d={10} st={1.8} hl={TC.accent} />
          </div>
          <div style={{ display: "flex", gap: 18, marginTop: 30 }}>
            <IconCol ids={["pv"]} label="Não despacháveis" nomes={["Fotovoltaica"]} d={36} />
            <IconCol ids={["bat", "h2"]} label="Despacháveis" nomes={["Bateria", "PEMFC"]} d={44} />
          </div>
        </div>
      </div>
      {/* conector "+" */}
      <div style={{ position: "absolute", left: M + W1 - 14, top: Y + H1 / 2 - 26, width: 52, height: 52, borderRadius: 26, background: "#fff", boxShadow: TC.shadow.m, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 4, ...enter(e(306)), transform: `scale(${0.6 + 0.4 * e(306, "snappy")})` }}>
        <Plus size={26} color={TC.accent} strokeWidth={2.6} />
      </div>
      {/* cartão 2 · ampliação */}
      <div style={{ ...place(p2, s2, FOC), zIndex: 3, pointerEvents: "none" }}>
        <div style={{ ...cardStyle(TC.accent), width: "100%", height: "100%", position: "relative", opacity: Math.min(1, k2 * 1.4), filter: k2 < 1 ? `blur(${(1 - k2) * 8}px)` : undefined, transform: `translateY(${(1 - k2) * 40}px) scale(${0.94 + 0.06 * k2})` }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Label t={TC} size={18} weight={650} color="rgba(255,255,255,0.72)">Ampliação do escopo</Label>
            <div style={enter(e(180))}><Pill t={TC} size={15} bg="rgba(255,255,255,0.14)" color="#fff">Contribuição adicional</Pill></div>
          </div>
          <div style={{ fontFamily: TC.font.display, fontSize: 38, fontWeight: 760, letterSpacing: "-0.03em", lineHeight: 1.12, color: "#fff", marginTop: 14 }}>
            <Words text="Otimizador / EMS hierárquico MILP–MPC" d={160} st={2.2} hl="#fff" />
          </div>
          <div style={{ fontFamily: TC.font.text, fontSize: 23, lineHeight: 1.4, color: "rgba(255,255,255,0.8)", marginTop: 12, maxWidth: 680, ...enter(e(172), 14, 6) }}>
            Determina o despacho ótimo dos recursos da configuração de microrrede.
          </div>
          <HierarquiaMini d={180} />
        </div>
      </div>
      <Label t={TC} size={16} weight={650} color={TC.ink3} style={{ position: "absolute", left: M + 4, top: 712, letterSpacing: "0.06em", textTransform: "uppercase", ...enter(e(322)) }}>Ampliações ao longo do desenvolvimento</Label>
      {amp.map((a, i) => (
        <Widget key={a.t} x={M + i * (tw + 24)} y={746} w={tw} h={208} d={328 + i * 7} pad={30}>
          <div style={{ display: "flex", gap: 8 }}>
            {a.r ? a.r.map((r) => <ResIcon key={r} id={r} size={54} variant="tint" />) : <Tile icon={a.i!} size={54} color={TC.accent} bg="#E6EDF7" />}
          </div>
          <div style={{ fontFamily: TC.font.display, fontSize: 25, fontWeight: 740, letterSpacing: "-0.02em", color: TC.ink, marginTop: 22, lineHeight: 1.15 }}>{a.t}</div>
          <Label t={TC} size={17} style={{ marginTop: 6 }}>{a.s}</Label>
        </Widget>
      ))}
      <div style={{ opacity: Math.min(1, e(350)) }}><Fonte t={TC} right style={{ bottom: 30 }}>Fonte: matriz de resultados do projeto (ABNT v5)</Fonte></div>
    </Stage>
  );
};

/* ================================================================== 02b · O que a literatura oferece (B) */
// Densidade QUALITATIVA (sem contagem de publicações): ampla para FV, eólica e redes; menor para baterias
// (tema recente); quase nula para PEMFC, cujos modelos são majoritariamente empíricos.
type Col = { res: ResId; tech?: Tech; nome: string; tags: string[]; d: number; st: number; nota: string; gap?: number };
const COLS: Col[] = [
  { res: "pv", tech: "pv", nome: "Fotovoltaica", tags: ["físico", "físico", "semiempírico", "físico", "físico", "semiempírico", "físico"], d: 26, st: 5, nota: "ampla variedade" },
  { res: "wind", tech: "wind", nome: "Eólica", tags: ["físico", "semiempírico", "físico", "físico", "semiempírico", "físico", "físico"], d: 30, st: 5, nota: "ampla variedade" },
  { res: "grid", nome: "Redes", tags: ["físico", "físico", "físico", "semiempírico", "físico", "físico"], d: 34, st: 5, nota: "ampla variedade" },
  { res: "bat", tech: "bat", nome: "Baterias", tags: ["físico", "semiempírico", "físico"], d: 104, st: 9, nota: "alguns · tema recente" },
  { res: "h2", tech: "h2", nome: "PEMFC", tags: ["empírico"], d: 168, st: 9, nota: "quase nada · empíricos", gap: 2 },
];
const CW = 196, CG = 18, X0 = 1800 - (5 * CW + 4 * CG), CH = 66, CGAP = 10, CY = 262;

const Artigo: React.FC<{ c: Col; i: number; k: number; band: number }> = ({ c, i, k, band }) => {
  const emp = c.tags[i] === "empírico";
  return (
    <div style={{ width: CW, height: CH, background: "#fff", borderRadius: 10, border: emp ? `1.5px dashed ${RES.h2.cor}` : `1px solid ${TB.hair}`,
      boxShadow: `0 1px 2px rgba(0,0,0,0.05), 0 8px 20px rgba(20,24,32,${0.06 + 0.06 * band})`, display: "flex", gap: 10, padding: 8, boxSizing: "border-box",
      opacity: Math.min(1, k * 1.6), transform: `translateY(${(1 - k) * -70}px) rotate(${(1 - k) * (i % 2 ? 4 : -4)}deg)`, position: "relative" }}>
      <div style={{ width: 50, height: 50, borderRadius: 7, background: "#F6F5F1", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        {c.tech ? <Glyph tech={c.tech} w={38} h={32} color={RES[c.res].cor} sw={2.2} axes="#C9C6BE" /> : <ResIcon id={c.res} size={34} variant="plain" />}
      </div>
      <div style={{ flex: 1, paddingTop: 3 }}>
        {[92, 76].map((w, j) => <div key={j} style={{ height: 5, width: `${w - ((i * 13 + j * 7) % 18)}%`, background: j === 0 ? "#CFCBC2" : "#E6E3DC", borderRadius: 3, marginBottom: 7 }} />)}
        <div style={{ fontFamily: TB.font.text, fontSize: 12, fontWeight: 650, color: emp ? RES.h2.cor : TB.ink3 }}>{c.tags[i]}</div>
      </div>
      {band > 0.01 && !emp && <div style={{ position: "absolute", inset: -1, borderRadius: 10, boxShadow: `0 0 0 2px ${TB.accent}`, opacity: band }} />}
    </div>
  );
};

export const F03_Literatura: React.FC = () => {
  const { e, f } = useE();
  const t = TB;
  const linhas: { ids: ResId[]; txt: string; d: number }[] = [
    { ids: ["pv", "wind", "grid"], txt: "Ampla variedade de modelos *fotovoltaicos, eólicos e de redes*", d: 22 },
    { ids: ["bat"], txt: "Alguns modelos de *baterias* — um tema mais recente", d: 98 },
    { ids: ["h2"], txt: "Para *PEMFC*, quase nada: modelos majoritariamente empíricos", d: 162 },
  ];
  // o foco vira protagonista: o resto da cena recua e a frase cresce no centro, em tamanho de título
  const FOCO = 262;
  const foco = e(FOCO, "smooth");
  const bg: React.CSSProperties = { position: "absolute", inset: 0, opacity: 1 - 0.86 * foco, filter: foco > 0.01 ? `blur(${foco * 7}px)` : undefined, transform: `scale(${1 - 0.04 * foco})` };
  // varredura de seleção: os modelos implementáveis acendem em sequência
  const band = (ci: number, i: number) => Math.max(0, Math.min(1, (f - 222 - ci * 5 - i * 2) / 10));
  return (
    <Stage t={t}>
     <div style={bg}>
      <Overline t={t} color={t.accent} style={{ position: "absolute", left: M, top: 100, ...enter(e(0)) }}>02 · Fundamentação científica</Overline>
      <RuleB x={M} y={176} h={150} d={4} />
      <div style={{ position: "absolute", left: M + 44, top: 166, width: 640, fontFamily: t.font.display, fontSize: 62, fontWeight: 770, letterSpacing: "-0.035em", lineHeight: 1.06, color: t.ink }}>
        <Words text="O que a literatura oferece" d={4} st={3} />
      </div>
      <div style={{ position: "absolute", left: M, top: 400, width: 590, display: "flex", flexDirection: "column", gap: 40 }}>
        {linhas.map((l) => (
          <div key={l.txt} style={{ display: "flex", alignItems: "flex-start", gap: 18 }}>
            <div style={{ display: "flex", gap: 6, flexShrink: 0, width: 132, ...enter(e(l.d), 12, 6) }}>
              {l.ids.map((id) => <ResIcon key={id} id={id} size={40} variant="solid" />)}
            </div>
            <div style={{ fontFamily: t.font.display, fontSize: 28, fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1.25, color: t.ink, width: 440 }}>
              <Words text={l.txt} d={l.d + 3} st={1.6} hl={t.accent} />
            </div>
          </div>
        ))}
      </div>
      {/* colunas por tecnologia */}
      {COLS.map((c, ci) => {
        const x = X0 + ci * (CW + CG);
        return (
          <div key={c.res} style={{ position: "absolute", left: x, top: 168, width: CW }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, paddingBottom: 14, borderBottom: `1.5px solid ${t.hair}`, ...enter(e(8 + ci * 3)) }}>
              <ResIcon id={c.res} size={38} variant="solid" />
              <div style={{ fontFamily: t.font.display, fontSize: 21, fontWeight: 720, color: t.ink, letterSpacing: "-0.02em" }}>{c.nome}</div>
            </div>
            <div style={{ position: "absolute", top: CY - 168, display: "flex", flexDirection: "column", gap: CGAP }}>
              {c.tags.map((_, i) => <Artigo key={i} c={c} i={i} k={e(c.d + i * c.st, "gentle")} band={band(ci, i)} />)}
              {Array.from({ length: c.gap ?? 0 }).map((_, j) => {
                const k = e(c.d + 12 + j * 10);
                const pulse = 0.55 + 0.45 * Math.sin((f - c.d) / 9 + j);
                return (
                  <div key={j} style={{ width: CW, height: CH, borderRadius: 10, border: `2px dashed ${RES.h2.cor}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(14,158,142,0.04)", opacity: Math.min(1, k * 1.3) * (f > c.d + 30 ? pulse : 1) }}>
                    <div style={{ fontFamily: t.font.display, fontSize: 26, fontWeight: 800, color: RES.h2.cor }}>?</div>
                  </div>
                );
              })}
            </div>
            <div style={{ position: "absolute", top: CY - 168 + 7 * (CH + CGAP) + 14, left: 0, right: 0, fontFamily: t.font.text, fontSize: 16, fontWeight: 650, color: c.res === "h2" ? RES.h2.cor : t.ink2, ...enter(e(c.d + c.tags.length * c.st + 6), 10, 4) }}>{c.nota}</div>
          </div>
        );
      })}
     </div>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center", pointerEvents: "none" }}>
        <Overline t={t} color={t.accent} style={{ marginBottom: 30, opacity: Math.min(1, e(FOCO + 4) * 1.3), transform: `translateY(${(1 - e(FOCO + 4)) * 16}px)` }}>O foco</Overline>
        <div style={{ fontFamily: t.font.display, fontSize: 92, fontWeight: 770, letterSpacing: "-0.04em", lineHeight: 1.06, color: t.ink, maxWidth: 1500 }}>
          <Words text="Modelos que possam ser *implementados* em um ambiente de simulação." d={FOCO + 10} st={2.6} hl={GRAD} />
        </div>
      </AbsoluteFill>
    </Stage>
  );
};
