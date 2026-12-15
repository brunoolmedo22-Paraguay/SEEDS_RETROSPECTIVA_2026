// Direção A — frames adicionais: Encerramento, integração MILP–MPC, Produção científica (CIM e ENCOM).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cpu, ScanLine, SlidersHorizontal, ShieldCheck, Share2 } from "lucide-react";
import { DIR, RES, ResId } from "../design/tokens";
import { Stage } from "../design/Stage";
import { Display, Overline, Body, Label, Hair, Title } from "../design/Type";
import { Card, Glass, Pill } from "../design/Surface";
import { LogoRow } from "../design/Logos";
import { ResIcon, Tile } from "../design/Icons";
import { Paper, VectorPage } from "../design/Doc";
import { Bars, LineChart } from "../design/Charts";
import { enter, prog, sp } from "../design/motion";
import { TXT } from "../content";

const t = DIR.A;

/* ------------------------------------------------------------------ Encerramento */
export const A_Encerramento: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const e = (d: number) => sp(f, fps, d);
  return (
    <Stage t={t}>
      <AbsoluteFill style={{ alignItems: "center", textAlign: "center" }}>
        <Overline t={t} style={{ marginTop: 150, ...enter(e(0)) }}>{TXT.video} · <span style={{ color: t.ink3 }}>{TXT.ano}</span></Overline>
        <Display t={t} size={128} style={{ marginTop: 26, ...enter(e(4), 30, 14) }}>Obrigado por assistir!</Display>
        <div style={{ marginTop: 34, fontSize: 36, fontWeight: 640, letterSpacing: "-0.02em", color: t.ink, ...enter(e(12)) }}>{TXT.nome}</div>
        <Body t={t} size={27} style={{ marginTop: 6, ...enter(e(14)) }}>{TXT.time} — {TXT.projeto}</Body>
        <Hair t={t} w={140} style={{ marginTop: 40, opacity: prog(f, 16, 34) }} />
        <Body t={t} size={22} style={{ marginTop: 32, ...enter(e(20)) }}>Agradecimento pelo apoio financeiro</Body>
        <div style={{ marginTop: 8, fontSize: 46, fontWeight: 680, letterSpacing: "-0.025em", color: t.ink, ...enter(e(22), 24, 10) }}>{TXT.cnpq}</div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 748, display: "flex", justifyContent: "center" }}>
        <LogoRow t={t} variant="tiles" bw={262} bh={168} gap={22} fill={0.7} tileR={28} reveal={[0, 1, 2, 3, 4, 5].map((i) => e(28 + i * 3))} />
      </div>
    </Stage>
  );
};

/* ------------------------------------------------------------------ MILP–MPC */
const RECS: { id: ResId; nome: string; nota: string; on: boolean }[] = [
  { id: "pv", nome: "Fotovoltaica", nota: "potencial do modelo físico", on: true },
  { id: "wind", nome: "Eólica", nota: "potencial do modelo físico", on: true },
  { id: "bat", nome: "Bateria", nota: "até dois bancos", on: true },
  { id: "h2", nome: "PEMFC · H₂", nota: "curva do modelo estacionário", on: true },
  { id: "grid", nome: "Rede (PCC)", nota: "tarifa declarada", on: true },
  { id: "therm", nome: "Térmica", nota: "modelo disponível · não conectado", on: false },
];

export const A_MILP: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const e = (d: number) => sp(f, fps, d);
  const X0 = 120, Y0 = 300, RW = 400, RH = 84, RG = 22;
  const core = { x: 700, y: 486, w: 330, h: 196 };
  const cy = core.y + core.h / 2;
  const wire = prog(f, 22, 60);
  return (
    <Stage t={t}>
      <div style={{ position: "absolute", left: X0, top: 96 }}>
        <Overline t={t} style={enter(e(0))}>Gerenciamento energético</Overline>
        <Title t={t} size={60} style={{ marginTop: 14, ...enter(e(3), 24, 10) }}>EMS hierárquico MILP–MPC</Title>
        <Body t={t} size={25} style={{ marginTop: 10, ...enter(e(6)) }}>Das bancadas independentes a recursos coordenados por um único despacho.</Body>
      </div>
      {/* conexões */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {RECS.map((r, i) => {
          const y = Y0 + i * (RH + RG) + RH / 2, x1 = X0 + RW, x2 = core.x;
          const ty = cy - 60 + i * 24;
          const d = `M${x1},${y} C${x1 + 120},${y} ${x2 - 130},${ty} ${x2},${ty}`;
          return (
            <g key={r.id}>
              <path d={d} fill="none" stroke={r.on ? RES[r.id].cor : "#C9CCD2"} strokeWidth={r.on ? 2.6 : 2} strokeDasharray={r.on ? `${wire * 600} 600` : "4 7"} opacity={r.on ? 0.9 : 0.8} strokeLinecap="round" />
            </g>
          );
        })}
        {/* saída: núcleo → painel do horizonte */}
        <path d={`M${core.x + core.w},${cy} L1176,${cy}`} stroke={t.ink} strokeWidth={2.4} strokeDasharray={`${prog(f, 40, 60) * 200} 200`} strokeLinecap="round" />
      </svg>
      {RECS.map((r, i) => (
        <div key={r.id} style={{ position: "absolute", left: X0, top: Y0 + i * (RH + RG), ...enter(e(8 + i * 2), 16, 6) }}>
          <Card t={t} r={22} elev={r.on ? "s" : "none"} bg={r.on ? "#fff" : "rgba(255,255,255,0.5)"} style={{ width: RW, height: RH, display: "flex", alignItems: "center", gap: 18, padding: "0 20px", boxSizing: "border-box" }}>
            <ResIcon id={r.id} size={50} variant={r.on ? "solid" : "tint"} style={{ opacity: r.on ? 1 : 0.55 }} />
            <div>
              <div style={{ fontSize: 22, fontWeight: 620, color: r.on ? t.ink : t.ink3, letterSpacing: "-0.015em" }}>{r.nome}</div>
              <Label t={t} size={15.5} color={t.ink3} style={{ marginTop: 2 }}>{r.nota}</Label>
            </div>
          </Card>
        </div>
      ))}
      {/* núcleo */}
      <div style={{ position: "absolute", left: core.x, top: core.y, ...enter(e(18), 20, 10) }}>
        <Glass t={t} r={34} thick elev="l" style={{ width: core.w, height: core.h, padding: 28, boxSizing: "border-box" }}>
          <Tile icon={Cpu} size={56} color="#fff" bg="linear-gradient(150deg, #2F6FD0, #173E7A)" />
          <div style={{ fontSize: 28, fontWeight: 680, letterSpacing: "-0.02em", color: t.ink, marginTop: 18 }}>EMS hierárquico</div>
          <Label t={t} size={17} style={{ marginTop: 4 }}>representação energética comum</Label>
        </Glass>
      </div>
      {/* painel do horizonte */}
      <div style={{ position: "absolute", left: 1176, top: 300, ...enter(e(26), 20, 10) }}>
        <Horizonte />
      </div>
      <Label t={t} size={16} color={t.ink3} style={{ position: "absolute", left: X0, bottom: 52 }}>
        Contribuição própria: EMS hierárquico MILP–MPC · O EMS anterior com metaheurísticas foi desenvolvido por Marília
      </Label>
      <Label t={t} size={16} color={t.ink3} style={{ position: "absolute", right: 120, bottom: 52 }}>Esquema conceitual · sem escala</Label>
    </Stage>
  );
};

/** Planejamento longo → sinal de valor futuro → MPC de janelas sucessivas → despacho coordenado (conceitual). */
const Horizonte: React.FC = () => {
  const f = useCurrentFrame();
  const W = 560, N = 24, cw = W / N;
  const k = 9; // intervalo corrente (conceitual)
  const win = 6; // janela MPC
  const p = prog(f, 34, 90);
  // despacho ilustrativo (proporções conceituais, não resultados)
  const stack = (i: number): [ResId, number][] => {
    const sol = Math.max(0, Math.sin(((i - 5) / 14) * Math.PI)) * 0.62;
    const bat = i > 15 ? 0.22 : i < 5 ? 0.1 : 0;
    const h2 = i > 17 ? 0.14 : 0;
    const grid = Math.max(0.06, 0.78 - sol - bat - h2);
    return [["grid", grid], ["pv", sol], ["bat", bat], ["h2", h2]];
  };
  const Row: React.FC<{ y: number; label: string; children: React.ReactNode }> = ({ label, children }) => (
    <div style={{ marginBottom: 26 }}>
      <Label t={t} size={16.5} weight={600} color={t.ink} style={{ marginBottom: 10 }}>{label}</Label>
      {children}
    </div>
  );
  return (
    <Card t={t} r={30} elev="m" style={{ width: W + 64, padding: 32, boxSizing: "border-box" }}>
      <Row y={0} label="1 · Planejamento de horizonte ampliado">
        <div style={{ height: 30, borderRadius: 10, background: "linear-gradient(90deg, #E8EEF9, #DCE6F7)", position: "relative" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${p * 100}%`, borderRadius: 10, background: "linear-gradient(90deg, rgba(47,111,208,0.18), rgba(47,111,208,0.28))" }} />
        </div>
      </Row>
      <Row y={0} label="2 · Sinal de valor futuro">
        <div style={{ height: 30, position: "relative" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 14, height: 2, background: t.hair }} />
          <div style={{ position: "absolute", left: (k + win) * cw - 11, top: 4, width: 22, height: 22, transform: "rotate(45deg)", borderRadius: 5, background: "#2F6FD0", boxShadow: "0 4px 12px rgba(47,111,208,0.35)" }} />
          <Label t={t} size={15} color={t.ink2} style={{ position: "absolute", left: (k + win) * cw + 22, top: 4, whiteSpace: "nowrap" }}>valor no fim da janela</Label>
        </div>
      </Row>
      <Row y={0} label="3 · MPC · decisões sucessivas">
        <div style={{ height: 3 * 20 + 2 * 6, position: "relative" }}>
          {[k - 2, k - 1, k].map((s, j) => (
            <div key={s} style={{ position: "absolute", left: s * cw, top: j * 26, width: win * cw, height: 20, borderRadius: 7, opacity: j === 2 ? 1 : 0.45,
              border: `1.5px solid ${j === 2 ? "#2F6FD0" : "rgba(47,111,208,0.5)"}`, background: "rgba(47,111,208,0.07)", boxSizing: "border-box", overflow: "hidden" }}>
              <div style={{ width: cw, height: "100%", background: "#2F6FD0" }} />
            </div>
          ))}
        </div>
      </Row>
      <Row y={0} label="4 · Despacho coordenado">
        <svg width={W} height={124}>
          {Array.from({ length: N }).map((_, i) => {
            let y = 124; const done = i <= k;
            return (
              <g key={i} opacity={done ? 1 : 0.18}>
                {stack(i).map(([r, v]) => {
                  const h = v * 124; y -= h;
                  return h > 0.5 ? <rect key={r} x={i * cw + 3} y={y} width={cw - 6} height={h} fill={RES[r].cor} rx={2} /> : null;
                })}
              </g>
            );
          })}
        </svg>
        <div style={{ display: "flex", gap: 20, marginTop: 12 }}>
          {(["grid", "pv", "bat", "h2"] as ResId[]).map((r) => (
            <div key={r} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, color: t.ink2 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: RES[r].cor }} />{RES[r].nome === "Hidrogênio" ? "PEMFC" : RES[r].nome}
            </div>
          ))}
        </div>
      </Row>
    </Card>
  );
};

/* ------------------------------------------------------------------ Produção científica — CIM */
const CIM = { mag: "#D6157E", stripe: ["#1E9BD7", "#3D58A8", "#7C2B8E", "#D6157E", "#E8462B", "#F5B21A", "#8DC63F"], m: ["#1E9BD7", "#7C2B8E", "#D6157E", "#8DC63F"] };
// Valores do resumo publicado (Olmedo et al., CIM 2026): RMSE [W] e tempo mediano amortizado por observação [µs].
const RMSE = [18.07, 7.91, 7.89, 7.91];
const TEMPO = [0.0125, 0.0204, 0.0381, 891.21];

export const A_CIM: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const e = (d: number) => sp(f, fps, d);
  const g = (d: number) => [0, 1, 2, 3].map((i) => prog(f, d + i * 4, d + i * 4 + 26));
  const lg = (v: number) => Math.log10(v) + 2.2; // escala log (0,01 µs → 0,2)
  return (
    <Stage t={t} tone="warm">
      <Overline t={t} style={{ position: "absolute", left: 120, top: 96, ...enter(e(0)) }}>Produção científica</Overline>
      <div style={{ position: "absolute", left: 120, top: 190, width: 6, height: 560 * prog(f, 2, 32), background: CIM.mag, borderRadius: 6 }} />
      <div style={{ position: "absolute", left: 170, top: 186, width: 760 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, ...enter(e(4)) }}>
          <Img src={staticFile("img/divulgacao/cim26_emblema.png")} style={{ height: 112 }} />
          <Img src={staticFile("img/divulgacao/cim26_palavra.png")} style={{ height: 92 }} />
        </div>
        <div style={{ fontSize: 26, fontWeight: 560, color: t.ink, marginTop: 26, ...enter(e(8)) }}>Congreso Internacional Multidisciplinario</div>
        <Body t={t} size={21} style={{ marginTop: 4, ...enter(e(9)) }}>Universidad Católica · Campus Alto Paraná</Body>
        <div style={{ display: "flex", marginTop: 26, width: 620 * prog(f, 10, 34), overflow: "hidden", borderRadius: 4 }}>
          {CIM.stripe.map((c) => <div key={c} style={{ flex: "0 0 auto", width: 620 / 7, height: 7, background: c }} />)}
        </div>
        <Title t={t} size={52} style={{ marginTop: 42, ...enter(e(14), 24, 10) }}>Avaliação de modelos fotovoltaicos</Title>
        <Body t={t} size={27} style={{ marginTop: 10, ...enter(e(16)) }}>Exatidão e custo computacional</Body>
        <div style={{ marginTop: 40, ...enter(e(22), 18, 8) }}>
          <Pill t={t} bg={CIM.mag} color="#fff" size={23} style={{ padding: "16px 28px", fontWeight: 650, boxShadow: `0 10px 30px ${CIM.mag}40` }}>Reconhecimento entre os melhores trabalhos</Pill>
        </div>
      </div>
      {/* artigo real + leitura dos resultados publicados */}
      <div style={{ position: "absolute", left: 1190, top: 96, ...enter(sp(f, fps, 6, "smooth", 40), 40, 0) }}>
        <Paper src="img/divulgacao/cim_artigo_p1.png" w={500} stack={1} elev={1} />
      </div>
      <div style={{ position: "absolute", left: 1040, top: 610, ...enter(e(24), 30, 12) }}>
        <Card t={t} r={28} elev="l" style={{ width: 760, padding: "26px 30px", boxSizing: "border-box" }}>
          <div style={{ display: "flex", gap: 40 }}>
            <div>
              <Label t={t} size={16} weight={620} color={t.ink}>Erro (RMSE)</Label>
              <Label t={t} size={13.5} color={t.ink3}>W · menor é melhor</Label>
              <div style={{ marginTop: 10 }}>
                <Bars t={t} w={320} h={190} values={RMSE} max={20} colors={CIM.m} labels={["M1", "M2", "M3", "M4"]} valueLabels={RMSE.map((v) => v.toLocaleString("pt-BR"))} grow={g(30)} font={15} gap={0.5} r={7} />
              </div>
            </div>
            <div style={{ width: 1, background: t.hair }} />
            <div>
              <Label t={t} size={16} weight={620} color={t.ink}>Custo por observação</Label>
              <Label t={t} size={13.5} color={t.ink3}>tempo mediano · µs · escala logarítmica</Label>
              <div style={{ marginTop: 10 }}>
                <Bars t={t} w={320} h={190} values={TEMPO.map(lg)} max={lg(2000)} colors={CIM.m} labels={["M1", "M2", "M3", "M4"]} valueLabels={TEMPO.map((v) => v.toLocaleString("pt-BR", { maximumFractionDigits: 4 }))} grow={g(40)} font={15} gap={0.5} r={7} />
              </div>
            </div>
          </div>
          <Label t={t} size={13} color={t.ink3} style={{ marginTop: 12 }}>Fonte: resumo do artigo publicado no CIM 2026 (M1 irradiância · M2 PVWatts · M3 Huld/PVGIS · M4 um diodo)</Label>
        </Card>
      </div>
    </Stage>
  );
};

/* ------------------------------------------------------------------ Produção científica — ENCOM */
const ENCOM = { navy: "#2B2A7E", green: "#139447", yellow: "#F2C230" };

export const A_ENCOM: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const e = (d: number) => sp(f, fps, d);
  // Curva de polarização ILUSTRATIVA (forma qualitativa; sem escala, sem dados do artigo)
  const n = 40, xs = Array.from({ length: n }, (_, i) => i / (n - 1));
  const v = (x: number) => 1 - (0.18 * Math.log(1 + 60 * x)) / Math.log(61) - 0.25 * x - 0.25 * Math.pow(x, 8);
  const ref = xs.filter((_, i) => i % 3 === 1).map((x) => [x, v(x) + Math.sin(x * 37) * 0.008] as [number, number]);
  const steps = [
    { i: ScanLine, l: "Curvas de referência digitalizadas" },
    { i: SlidersHorizontal, l: "Identificação paramétrica" },
    { i: ShieldCheck, l: "Verificação independente" },
    { i: Share2, l: "Código, dados e interface abertos" },
  ];
  return (
    <Stage t={t}>
      <Overline t={t} style={{ position: "absolute", left: 120, top: 96, ...enter(e(0)) }}>Produção científica</Overline>
      <div style={{ position: "absolute", left: 120, top: 180, width: 860 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 26, ...enter(e(3)) }}>
          <div style={{ width: 132, height: 116, borderRadius: 26, background: "#fff", boxShadow: t.shadow.s, border: `1px solid ${t.hair}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Img src={staticFile("img/divulgacao/encom_logo.png")} style={{ height: 92 }} />
          </div>
          <div>
            <div style={{ fontSize: 23, fontWeight: 620, color: t.ink }}>ENCOM 2026</div>
            <Body t={t} size={19} style={{ marginTop: 2 }}>Apresentação oral por Jorge Javier Gimenez Ledesma</Body>
          </div>
        </div>
        <Title t={t} size={44} style={{ marginTop: 44, lineHeight: 1.16, ...enter(e(8), 24, 10) }}>{TXT.encomTitulo}</Title>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 40 }}>
          {steps.map((s, i) => (
            <div key={s.l} style={{ display: "flex", alignItems: "center", gap: 16, ...enter(e(14 + i * 3), 14, 6) }}>
              <Tile icon={s.i} size={44} color={ENCOM.navy} bg="#ECECF6" />
              <div style={{ fontSize: 22, fontWeight: 540, color: t.ink, letterSpacing: "-0.01em" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 1080, top: 150, ...enter(sp(f, fps, 8, "smooth", 40), 40, 0) }}>
        <Card t={t} r={30} elev="l" style={{ width: 720, height: 530, padding: "30px 34px", boxSizing: "border-box" }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
            <Label t={t} size={18} weight={640} color={t.ink}>Curva de polarização PEMFC</Label>
            <Label t={t} size={14} color={t.ink3}>ilustrativo · sem escala</Label>
          </div>
          <div style={{ position: "relative", marginTop: 18 }}>
            <LineChart t={t} id="encom" w={652} h={400} xd={[0, 1]} yd={[0.25, 1.05]} reveal={prog(f, 20, 70)} pad={{ l: 30, r: 10, t: 10, b: 36 }} axes
              series={[{ x: xs, y: xs.map(v), color: ENCOM.navy, width: 3.5, smooth: true }]} />
            <svg width={652} height={400} style={{ position: "absolute", left: 0, top: 0 }}>
              {ref.map(([x, y], i) => (
                <circle key={i} cx={30 + x * 612} cy={10 + (1 - (y - 0.25) / 0.8) * 354} r={6} fill="#fff" stroke={ENCOM.green} strokeWidth={2.5} opacity={prog(f, 14 + i * 1.2, 24 + i * 1.2)} />
              ))}
              <text x={642} y={390} textAnchor="end" fontFamily={t.font.text} fontSize={15} fill={t.ink3}>corrente</text>
              <text x={42} y={20} fontFamily={t.font.text} fontSize={15} fill={t.ink3}>tensão</text>
            </svg>
          </div>
          <div style={{ display: "flex", gap: 26, marginTop: 4 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, color: t.ink2 }}><div style={{ width: 12, height: 12, borderRadius: 6, border: `2.5px solid ${ENCOM.green}` }} />Referência</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, color: t.ink2 }}><div style={{ width: 18, borderTop: `3.5px solid ${ENCOM.navy}` }} />Modelo reproduzido</div>
          </div>
        </Card>
      </div>
      <div style={{ position: "absolute", left: 1084, top: 754, ...enter(e(30), 24, 10) }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: "-0.05em", color: ENCOM.navy, lineHeight: 1 }}>2º</div>
          <div>
            <div style={{ fontSize: 48, fontWeight: 680, letterSpacing: "-0.025em", color: t.ink }}>melhor artigo</div>
            <Body t={t} size={22}>ENCOM 2026</Body>
          </div>
        </div>
      </div>
    </Stage>
  );
};
