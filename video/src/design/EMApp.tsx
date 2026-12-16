import React from "react";
import { Tokens, RES, ResId } from "./tokens";
import { ResIcon } from "./Icons";
import { Window, Segmented } from "./Window";
import { LineChart, Bars, Legend } from "./Charts";
import { Label } from "./Type";
import D from "../data/bancadas.json";

/**
 * Energy Multimodel reconstruído em vetor (conteúdo transcrito das capturas reais e dos perfis de
 * exemplo da aplicação; ver FERRAMENTAS/preparar_dados_bancadas.py). Nada é inventado: KPIs são os
 * valores exibidos pelas bancadas; gráficos usam os perfis de entrada reais ou curvas digitalizadas.
 */
export type Bench = "solar" | "eolica" | "bateria" | "h2" | "termica";
const BENCHES: { id: Bench; res: ResId; nome: string }[] = [
  { id: "solar", res: "pv", nome: "Solar" },
  { id: "eolica", res: "wind", nome: "Eólica" },
  { id: "bateria", res: "bat", nome: "Bateria" },
  { id: "h2", res: "h2", nome: "Hidrogênio" },
  { id: "termica", res: "therm", nome: "Térmica" },
];
const SECOES: Record<Bench, { items: string[]; ativo: number }> = {
  solar: { items: ["Visão geral", "Entrada", "Modelos", "Comparação", "Exportação"], ativo: 3 },
  eolica: { items: ["Visão geral", "Simulação", "Catálogo", "Exportação"], ativo: 1 },
  bateria: { items: ["Visão geral", "Simulação", "Comparação", "Exportação"], ativo: 1 },
  h2: { items: ["Visão geral", "Simulação", "Caracterização", "Exportação"], ativo: 1 },
  termica: { items: ["Visão geral", "Simulação", "Exportação"], ativo: 1 },
};

type KpiT = { label: string; value: string; unit?: string; sub?: string; tone?: string };

export const AppIcon: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.27, background: "linear-gradient(150deg, #2F6FD0, #173E7A)", position: "relative", overflow: "hidden", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.3), 0 2px 6px rgba(23,62,122,0.35)" }}>
    {(["pv", "wind", "bat", "h2"] as ResId[]).map((r, i) => (
      <div key={r} style={{ position: "absolute", width: size * 0.26, height: size * 0.26, borderRadius: size * 0.08, background: RES[r].cor, left: size * (0.2 + (i % 2) * 0.34), top: size * (0.2 + Math.floor(i / 2) * 0.34), boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35)" }} />
    ))}
  </div>
);

// Notas de rodapé da barra lateral — texto das próprias bancadas (capturas reais).
const RODAPE: Record<Bench, string> = {
  solar: "Janela 12:00–13:59 · 120 min · 3 de 3 modelos disponíveis",
  eolica: "Medições assumidas na altura do cubo · sem esteira · direção não penaliza a potência",
  bateria: "Corrente positiva = descarga · corrente negativa = carga",
  h2: "Modelo PEMFC Horizon equivalente; uso preliminar em estudos de EMS",
  termica: "Modelo operacional-econômico; não modela caldeira nem ciclo termodinâmico",
};

const Sidebar: React.FC<{ t: Tokens; active: Bench; big?: boolean }> = ({ t, active, big }) => {
  const s = big ? 1.12 : 1;
  return (
    <div style={{ padding: `${8 * s}px ${16 * s}px`, display: "flex", flexDirection: "column", gap: 4 * s, height: "100%", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 * s, padding: `4px ${10 * s}px ${22 * s}px` }}>
        <AppIcon size={38 * s} />
        <div>
          <div style={{ fontFamily: t.font.text, fontSize: 17 * s, fontWeight: 650, color: t.ink, letterSpacing: "-0.015em" }}>Energy Multimodel</div>
          <div style={{ fontFamily: t.font.text, fontSize: 13 * s, color: t.ink2, marginTop: 1 }}>Bancadas de modelagem</div>
        </div>
      </div>
      <div style={{ fontFamily: t.font.text, fontSize: 13 * s, fontWeight: 600, color: t.ink3, padding: `0 ${10 * s}px ${8 * s}px` }}>Bancadas</div>
      {BENCHES.map((b) => {
        const on = b.id === active;
        return (
          <div key={b.id} style={{ display: "flex", alignItems: "center", gap: 12 * s, padding: `${8 * s}px ${10 * s}px`, borderRadius: 10 * s, background: on ? "rgba(0,0,0,0.065)" : "transparent" }}>
            <ResIcon id={b.res} size={30 * s} variant={on ? "solid" : "tint"} />
            <div style={{ fontFamily: t.font.text, fontSize: 16.5 * s, fontWeight: on ? 620 : 500, color: on ? t.ink : t.ink2 }}>{b.nome}</div>
          </div>
        );
      })}
      <div style={{ flex: 1 }} />
      <div style={{ margin: `0 ${10 * s}px ${26 * s}px`, paddingTop: 16 * s, borderTop: `1px solid ${t.hair}`, fontFamily: t.font.text, fontSize: 13.5 * s, lineHeight: 1.45, color: t.ink3 }}>{RODAPE[active]}</div>
    </div>
  );
};

const Kpi: React.FC<{ t: Tokens; k: KpiT; w: number; big?: boolean; enter?: number }> = ({ t, k, w, big, enter = 1 }) => (
  <div style={{ width: w, padding: big ? "22px 24px" : "18px 20px", boxSizing: "border-box", background: "#fff", borderRadius: big ? 22 : 16, border: `1px solid ${t.hair}`, boxShadow: "0 1px 2px rgba(16,24,40,0.04)", opacity: Math.min(1, enter * 1.4), transform: `translateY(${(1 - enter) * 14}px)` }}>
    <Label t={t} size={big ? 16 : 14.5} weight={520}>{k.label}</Label>
    <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: big ? 10 : 8 }}>
      <div style={{ whiteSpace: "nowrap", fontFamily: t.font.display, fontSize: big ? 44 : 32, fontWeight: 680, letterSpacing: "-0.03em", color: k.tone ?? t.ink, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{k.value}</div>
      {k.unit && <div style={{ fontFamily: t.font.text, fontSize: big ? 20 : 17, fontWeight: 560, color: t.ink2 }}>{k.unit}</div>}
    </div>
    {k.sub && <Label t={t} size={big ? 14.5 : 13.5} style={{ marginTop: 8 }} color={t.ink3}>{k.sub}</Label>}
  </div>
);

type BenchContent = { titulo: string; sub: string; chip?: string; kpis: KpiT[]; chart: (t: Tokens, w: number, h: number, reveal: number, id: string) => React.ReactNode; chartTitle: string; chartUnit: string; legend?: { color: string; label: string; dash?: boolean }[] };

const S = D.solar_saida;
const fmt = (v: number) => v.toLocaleString("pt-BR");
const CONTENT: Partial<Record<Bench, BenchContent>> = {
  solar: {
    titulo: "Comparação dos modelos", sub: "Módulo CS7L-580MS (HiKu7) · janela de 120 min, passo de 1 min", chip: "Referência · Modelo 3 (SDM)",
    kpis: [
      { label: "Modelos comparados", value: "3" },
      { label: "Dispersão de energia", value: "0,7611", unit: "kWh", sub: "12,50 % da média" },
      { label: "Dispersão de pico", value: "411,1", unit: "W" },
      { label: "Janela", value: "120", unit: "min", sub: "passo de 1 min" },
    ],
    chartTitle: "Potência do arranjo", chartUnit: "W",
    legend: [{ color: "#2F7BE0", label: "Modelo 1 · Irradiância" }, { color: "#12A27A", label: "Modelo 2 · NOCT + eficiência" }, { color: RES.pv.cor, label: "Modelo 3 · Single Diode" }],
    chart: (t, w, h, reveal, id) => (
      <LineChart t={t} id={id} w={w} h={h} reveal={reveal} xd={[0, 120]} yd={[2500, 3600]}
        xt={[0, 30, 60, 90, 120].map((v, i) => ({ v, label: ["12:00", "12:30", "13:00", "13:30", "14:00"][i] }))}
        yt={[2600, 2800, 3000, 3200, 3400].map((v) => ({ v, label: fmt(v) }))}
        series={[
          { x: S.t_min, y: S.m1_w, color: "#2F7BE0", smooth: true, width: 3.5 },
          { x: S.t_min, y: S.m2_w, color: "#12A27A", smooth: true, width: 3.5 },
          { x: S.t_min, y: S.m3_w, color: RES.pv.cor, smooth: true, width: 3.5 },
        ]} />
    ),
  },
  h2: {
    titulo: "Operação por potência solicitada", sub: "PEMFC ≈ 66 kW · passo interno de 1,00 s · perfil de exemplo da bancada",
    chip: "Modelo dinâmico PEMFC",
    kpis: [
      { label: "Energia solicitada", value: "2,84", unit: "kWh" },
      { label: "Energia entregue", value: "2,85", unit: "kWh" },
      { label: "H₂ consumido", value: "0,206", unit: "kg", tone: RES.h2.cor },
      { label: "Eficiência líquida média", value: "44,8", unit: "%" },
      { label: "Déficit máximo", value: "13,00", unit: "kW" },
    ],
    chartTitle: "Potência solicitada à célula", chartUnit: "kW",
    chart: (t, w, h, reveal) => {
      const v = D.h2.p_kw;
      const grow = v.map((_, i) => Math.max(0, Math.min(1, reveal * v.length * 1.15 - i)));
      return <Bars t={t} w={w} h={h} values={v} max={60} colors={[RES.h2.cor]} labels={v.map((_, i) => `13:0${i}`)} valueLabels={v.map((x) => fmt(x))} grow={grow} gap={0.55} font={16} />;
    },
  },
  eolica: {
    titulo: "Perfil de potência e energia", sub: "Nordex N117/2400 · exemplo sintético (litoral do Ceará) · 1 semana, passo de 10 min",
    chip: "Simulação concluída",
    kpis: [
      { label: "Referência unitária", value: "2,40", unit: "MW" },
      { label: "Rotor", value: "117", unit: "m" },
      { label: "Densidade de referência", value: "1,225", unit: "kg/m³" },
      { label: "Aerogeradores", value: "1" },
    ],
    chartTitle: "Velocidade do vento (entrada)", chartUnit: "m/s",
    legend: [{ color: RES.wind.cor, label: "Altura do cubo · perfil de exemplo" }],
    chart: (t, w, h, reveal, id) => (
      <LineChart t={t} id={id} w={w} h={h} reveal={reveal} xd={[0, 1007]} yd={[0, 14]}
        xt={[0, 144, 288, 432, 576, 720, 864, 1007].map((v, i) => ({ v, label: i === 7 ? "7 d" : `${i} d` }))}
        yt={[0, 4, 8, 12].map((v) => ({ v, label: String(v) }))}
        series={[{ y: D.eolica.v_ms, color: RES.wind.cor, width: 2.2, area: true }]} />
    ),
  },
  termica: {
    titulo: "Usina termelétrica de grande porte", sub: "Gás natural · programa de exemplo com violações de teste",
    chip: "Inflexibilidade habilitada",
    kpis: [
      { label: "Potência máxima", value: "300", unit: "MW" },
      { label: "CVU", value: "420", unit: "R$/MWh", tone: RES.cost.cor },
      { label: "Inflexibilidade", value: "80–120", unit: "MW" },
      { label: "Programa", value: "96 × 30", unit: "min" },
    ],
    chartTitle: "Programa solicitado", chartUnit: "MW",
    legend: [{ color: RES.therm.cor, label: "Potência solicitada" }, { color: "#8A919C", label: "Inflexibilidade", dash: true }],
    chart: (t, w, h, reveal, id) => (
      <LineChart t={t} id={id} w={w} h={h} reveal={reveal} xd={[0, 96]} yd={[0, 350]}
        xt={[0, 24, 48, 72, 96].map((v) => ({ v, label: `${v / 2} h` }))}
        yt={[0, 100, 200, 300].map((v) => ({ v, label: String(v) }))}
        refs={[{ y: 300, color: RES.grid.cor, label: "Potência máxima · 300 MW" }]}
        series={[
          { y: [...D.termica.inflex_mw, D.termica.inflex_mw[95]], color: "#8A919C", step: true, width: 2.2, dash: "7 6" },
          { y: [...D.termica.p_mw, D.termica.p_mw[95]], color: RES.therm.cor, step: true, width: 3, area: true },
        ]} />
    ),
  },
  bateria: {
    titulo: "Circuito equivalente · 2 RC", sub: "Banco 12 S × 4 P · célula Li-Ion 18650 3,7 V 2,35 Ah · ≈ 0,417 kWh",
    chip: "Simulação temporal",
    kpis: [
      { label: "SOC inicial", value: "90,0", unit: "%" },
      { label: "SOC final", value: "87,4", unit: "%", sub: "−2,6 p.p.", tone: RES.bat.cor },
      { label: "Tensão mínima", value: "47,92", unit: "V" },
    ],
    chartTitle: "Perfil de corrente", chartUnit: "A",
    legend: [{ color: RES.bat.cor, label: "Corrente (+ descarga · − carga)" }],
    chart: (t, w, h, reveal, id) => (
      <LineChart t={t} id={id} w={w} h={h} reveal={reveal} xd={[0, 610]} yd={[-2.5, 4.8]}
        xt={[0, 120, 240, 360, 480, 600].map((v) => ({ v, label: `${v} s` }))}
        yt={[-2, 0, 2, 4].map((v) => ({ v, label: v.toLocaleString("pt-BR") }))}
        series={[{ x: [...D.bateria.i_a.map((_, i) => i * 10), 610], y: [...D.bateria.i_a, D.bateria.i_a[60]], color: RES.bat.cor, step: true, width: 3, area: true }]} />
    ),
  },
};

/** Conteúdo de uma bancada, dimensionado para (w × h). `p` = progresso de entrada 0–1 (gráfico por último). */
export const BenchView: React.FC<{ t: Tokens; bench: Bench; w: number; h: number; p?: number; big?: boolean; id: string }> = ({ t, bench, w, h, p = 1, big, id }) => {
  const c = CONTENT[bench]!;
  const pad = big ? 44 : 36, gap = big ? 20 : 16;
  const n = c.kpis.length;
  const kw = (w - pad * 2 - gap * (n - 1)) / n;
  const head = big ? 104 : 92, kh = big ? 150 : (c.kpis.some((k) => k.sub) ? 126 : 104);
  const ch = h - pad * 2 - head - kh - gap * 2;
  const e = (i: number) => Math.max(0, Math.min(1, p * 4 - i * 0.35));
  return (
    <div style={{ position: "absolute", inset: 0, padding: pad, boxSizing: "border-box", background: "#F7F8FA" }}>
      <div style={{ height: head, display: "flex", alignItems: "center", gap: 20 }}>
        <ResIcon id={BENCHES.find((b) => b.id === bench)!.res} size={big ? 68 : 60} variant="solid" />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: t.font.display, fontSize: big ? 36 : 31, fontWeight: 700, letterSpacing: "-0.028em", color: t.ink, lineHeight: 1.1 }}>{c.titulo}</div>
          <Label t={t} size={big ? 17.5 : 16} style={{ marginTop: 6 }}>{c.sub}</Label>
        </div>
        {c.chip && <div style={{ padding: "9px 16px", borderRadius: 999, background: "#fff", border: `1px solid ${t.hair}`, fontFamily: t.font.text, fontSize: 15, fontWeight: 560, color: t.ink, whiteSpace: "nowrap" }}>{c.chip}</div>}
      </div>
      <div style={{ display: "flex", gap, marginTop: gap }}>
        {c.kpis.map((k, i) => <Kpi key={k.label} t={t} k={k} w={kw} big={big} enter={e(i + 1)} />)}
      </div>
      <div style={{ marginTop: gap, height: ch, background: "#fff", borderRadius: big ? 22 : 16, border: `1px solid ${t.hair}`, boxShadow: "0 1px 2px rgba(16,24,40,0.04)", padding: "22px 28px 18px", boxSizing: "border-box", opacity: Math.min(1, e(n + 1) * 1.5) }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, height: 30 }}>
          <div style={{ fontFamily: t.font.text, fontSize: 19, fontWeight: 640, color: t.ink, letterSpacing: "-0.015em" }}>{c.chartTitle}</div>
          <Label t={t} size={16} color={t.ink3}>{c.chartUnit}</Label>
          <div style={{ flex: 1 }} />
          {c.legend && <Legend t={t} items={c.legend} size={15} />}
        </div>
        <div style={{ marginTop: 14 }}>{c.chart(t, w - pad * 2 - 56, ch - 22 - 18 - 30 - 14, Math.max(0, Math.min(1, (p - 0.35) / 0.65)), id)}</div>
      </div>
    </div>
  );
};

/** Aplicativo completo dentro de uma janela macOS. */
export const EMWindow: React.FC<{ t: Tokens; bench: Bench; w: number; h: number; p?: number; style?: React.CSSProperties; flat?: boolean; sidebarW?: number; id: string; big?: boolean }> = ({ t, bench, w, h, p = 1, style, flat, sidebarW = 270, id, big }) => (
  <Window t={t} w={w} h={h} sidebar={<Sidebar t={t} active={bench} big={big} />} sidebarW={sidebarW} flat={flat} style={style}
    toolbar={<Segmented t={t} items={SECOES[bench].items} active={SECOES[bench].ativo} size={big ? 16 : 15} />}>
    <BenchView t={t} bench={bench} w={w - sidebarW} h={h - 60} p={p} id={id} big={big} />
  </Window>
);
