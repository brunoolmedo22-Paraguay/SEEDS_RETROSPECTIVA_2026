import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, easeInOut, easeOut, mixColor, prog, spr } from "../anim";
import { Field } from "../components/Field";
import { Kinetic, Wipe } from "../components/Kinetic";
import { BANCADAS, Bancada, CONTENT_H, CONTENT_W, scrollOf, tabRect, WIN } from "../recursos";
import { C, F } from "../theme";

/** Cabeçalho de capítulo — número em mono, título cinético e linha de apoio. */
export const ChapterHead: React.FC<{ n: string; title: string; sub: string; start: number; exitAt?: number; x?: number; y?: number; color?: string }> = ({
  n, title, sub, start, exitAt, x = 170, y = 62, color = C.sTeal,
}) => {
  const f = useCurrentFrame();
  const out = exitAt !== undefined ? prog(f, exitAt, exitAt + 14, easeInOut) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "baseline", gap: 26, opacity: 1 - out, transform: `translateY(${-out * 16}px)` }}>
      <Wipe start={start} dur={14}>
        <span style={{ fontFamily: F.mono, fontSize: 20, fontWeight: 600, letterSpacing: 3, color }}>{n}</span>
      </Wipe>
      <span style={{ fontFamily: F.display, fontSize: 52, fontWeight: 600, color: C.text, letterSpacing: "-0.015em" }}>
        <Kinetic text={title} start={start + 4} stagger={1.1} />
      </span>
      <Wipe start={start + 18} dur={18}>
        <span style={{ fontFamily: F.text, fontSize: 22, color: C.dim }}>{sub}</span>
      </Wipe>
    </div>
  );
};

const Sidebar: React.FC<{ b: Bancada; t: number; dir: 1 | -1 }> = ({ b, t, dir }) => {
  // t: 0 = entrando (abaixo), 1 = em repouso; dir -1 = saindo para cima
  const y = dir === 1 ? (1 - t) * 40 : -(1 - t) * 30;
  return (
    <div style={{ position: "absolute", inset: 0, padding: "30px 28px", opacity: t, transform: `translateY(${y}px)` }}>
      <div style={{ border: "1px solid rgba(255,255,255,0.14)", borderRadius: 10, padding: "11px 0", textAlign: "center", fontFamily: F.text, fontWeight: 700, fontSize: 15, color: "#E6ECF2", letterSpacing: 0.4 }}>
        ← FONTES DE ENERGIA
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 28 }}>
        <Img src={staticFile(`img/em/${b.id}_icone.png`)} style={{ width: 86, height: 86, borderRadius: 18 }} />
        <div style={{ fontFamily: F.text, fontWeight: 700, fontSize: 21, letterSpacing: 5, color: "#F2F5F8", marginTop: 18 }}>{b.nome}</div>
        <div style={{ fontFamily: F.text, fontWeight: 600, fontSize: 11.5, letterSpacing: 1.8, color: "rgba(230,238,245,0.6)", marginTop: 8 }}>{b.sub}</div>
      </div>
      <div style={{ fontFamily: F.text, fontSize: 12, letterSpacing: 2, color: "rgba(230,238,245,0.55)", marginTop: 30, marginBottom: 12, fontWeight: 600 }}>NAVEGAÇÃO</div>
      {b.nav.map((n, i) => (
        <div
          key={n}
          style={{
            border: `1px solid ${i === b.ativo ? "rgba(120,180,240,0.55)" : "rgba(255,255,255,0.12)"}`,
            background: i === b.ativo ? "linear-gradient(180deg,#1C4A74,#163A5C)" : "rgba(255,255,255,0.03)",
            borderRadius: 10, padding: "11px 0", textAlign: "center", fontFamily: F.text, fontWeight: 650, fontSize: 15, color: "#EEF2F6", marginBottom: 12,
          }}
        >
          {n}
        </div>
      ))}
    </div>
  );
};

const Content: React.FC<{ b: Bancada; local: number; hold: number; leaving: number }> = ({ b, local, hold, leaving }) => {
  const { fps } = useVideoConfig();
  const sc = scrollOf(b);
  const scroll = interpolate(local, [18, Math.max(19, hold)], [0, sc], { ...clamp, easing: easeInOut });
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${-scroll - leaving * 26}px)`, opacity: 1 - leaving }}>
      {b.cards.map((c, i) => {
        const s = spr(local, fps, i * 2.5, 17, 0.7, 130);
        return (
          <div
            key={c.img}
            style={{
              position: "absolute", left: c.x, top: c.y, width: c.w, height: c.h, borderRadius: 10, overflow: "hidden",
              boxShadow: "0 1px 0 rgba(15,30,50,0.06), 0 10px 28px rgba(15,30,50,0.10)",
              opacity: Math.min(1, s * 1.3), transform: `translateY(${(1 - s) * 48}px) scale(${0.965 + 0.035 * s})`, transformOrigin: "50% 0%",
            }}
          >
            <Img src={staticFile(`img/${c.img}`)} style={{ width: "100%", height: "100%", display: "block" }} />
          </div>
        );
      })}
    </div>
  );
};

const Cursor: React.FC<{ x: number; y: number; press: number }> = ({ x, y, press }) => (
  <div style={{ position: "absolute", left: x, top: y, pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: -26, top: -26, width: 52, height: 52, borderRadius: 26, border: `2px solid ${C.text}`, opacity: press * 0.7, transform: `scale(${0.4 + (1 - press) * 1.2})` }} />
    <svg width={26} height={30} viewBox="0 0 26 30" style={{ transform: `scale(${1 - press * 0.12})`, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))" }}>
      <path d="M2 2 L2 24 L8 18.5 L12.5 28 L16.5 26.2 L12 17 L20.5 17 Z" fill="#fff" stroke="#0B0F14" strokeWidth={1.6} strokeLinejoin="round" />
    </svg>
  </div>
);

export const EnergyMultimodel: React.FC<{ tabs: number[]; exitAt: number }> = ({ tabs, exitAt }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrada da janela: uma linha horizontal que se abre em quadro.
  const openX = prog(f, 0, 16, easeOut);
  const openY = prog(f, 7, 30, easeOut);
  const exit = prog(f, exitAt, exitAt + 18, easeInOut);

  let k = -1;
  tabs.forEach((t, i) => { if (f >= t) k = i; });
  const cur = k >= 0 ? BANCADAS[k] : null;
  const prev = k > 0 ? BANCADAS[k - 1] : null;
  const tSwitch = k >= 0 ? prog(f, tabs[k], tabs[k] + 16) : 0;
  const nextT = k + 1 < tabs.length ? tabs[k + 1] : exitAt;

  const sideColor = cur ? (prev ? mixColor(prev.side, cur.side, tSwitch) : cur.side) : "#1A2430";
  const sideColor2 = cur ? (prev ? mixColor(prev.side2, cur.side2, tSwitch) : cur.side2) : "#141C26";
  const contentBg = k < 0 ? "#0F151D" : k === 0 ? mixColor("#0F151D", "#F4F6F8", tSwitch) : "#F4F6F8";
  const accent = cur ? (prev ? mixColor(prev.cor, cur.cor, tSwitch) : cur.cor) : C.sTeal;

  // Indicador de aba ativa
  const ind = k < 0 ? null : (() => {
    const a = tabRect(Math.max(0, k - 1)), b = tabRect(k);
    const s = k === 0 ? 1 : spr(f, fps, tabs[k], 18, 0.8, 150);
    return { x: a.x + (b.x - a.x) * s, w: b.w };
  })();

  // Cursor: viaja até a próxima aba e clica.
  const cursorPos = (() => {
    const targets = tabs.map((t, i) => ({ t, r: tabRect(i) }));
    const pts = [{ t: 18, x: WIN.x + WIN.w * 0.62, y: WIN.y + 420 }, ...targets.map(({ t, r }) => ({ t, x: r.x + r.w * 0.58, y: r.y + r.h * 0.62 }))];
    let i = 0;
    while (i < pts.length - 1 && f >= pts[i + 1].t) i++;
    if (i >= pts.length - 1) return { ...pts[pts.length - 1] };
    const a = pts[i], b = pts[i + 1];
    const m = interpolate(f, [b.t - 20, b.t - 3], [0, 1], { ...clamp, easing: easeInOut });
    return { x: a.x + (b.x - a.x) * m, y: a.y + (b.y - a.y) * m + Math.sin(m * Math.PI) * 26 };
  })();
  const press = Math.max(0, ...tabs.map((t) => interpolate(f, [t - 3, t, t + 12], [0, 1, 0], clamp)));
  const cursorOp = interpolate(f, [16, 26, exitAt - 10, exitAt], [0, 1, 1, 0], clamp);

  return (
    <AbsoluteFill>
      <Field glow={accent} glowX={50} glowY={60} glowOpacity={0.12 * (1 - exit)} gridOpacity={0.8} />
      <ChapterHead n="05" title="Energy Multimodel" sub="Primeira plataforma · bancadas individuais por recurso" start={6} exitAt={exitAt} />

      {/* Janela */}
      <div
        style={{
          position: "absolute", left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, borderRadius: 18, overflow: "hidden",
          background: "#0F151D", border: "1px solid rgba(160,190,220,0.18)",
          boxShadow: `0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,0,0,0.4), 0 0 90px ${accent}22`,
          clipPath: `inset(${(1 - openY) * 49.5}% ${(1 - openX) * 50}% round 18px)`,
          opacity: 1 - exit, transform: `scale(${1 - exit * 0.04})`,
        }}
      >
        {/* barra de título */}
        <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: WIN.bar, background: "#0B1017", borderBottom: "1px solid rgba(160,190,220,0.12)", display: "flex", alignItems: "center", paddingLeft: 24, gap: 12 }}>
          <div style={{ width: 11, height: 11, borderRadius: 6, background: accent, boxShadow: `0 0 12px ${accent}` }} />
          <span style={{ fontFamily: F.text, fontWeight: 700, fontSize: 17, color: C.text, letterSpacing: 0.2 }}>Energy Multimodel</span>
          <span style={{ fontFamily: F.mono, fontSize: 12, color: C.dim, letterSpacing: 1.5, marginLeft: 6 }}>BANCADAS</span>
        </div>
        {/* barra lateral (reconstrução da identidade de cada bancada) */}
        <div style={{ position: "absolute", left: 0, top: WIN.bar, width: WIN.side, bottom: 0, background: `linear-gradient(180deg, ${sideColor}, ${sideColor2})`, overflow: "hidden" }}>
          {prev && tSwitch < 1 ? <Sidebar b={prev} t={1 - tSwitch} dir={-1} /> : null}
          {cur ? <Sidebar b={cur} t={tSwitch} dir={1} /> : null}
        </div>
        {/* conteúdo: cartões recortados das capturas reais */}
        <div style={{ position: "absolute", left: WIN.side, top: WIN.bar, width: CONTENT_W, height: CONTENT_H + 40, background: contentBg, overflow: "hidden" }}>
          {prev && f < tabs[k] + 12 ? <Content b={prev} local={f - tabs[k - 1]} hold={tabs[k] - tabs[k - 1]} leaving={prog(f, tabs[k], tabs[k] + 10)} /> : null}
          {cur ? <Content b={cur} local={f - tabs[k]} hold={nextT - tabs[k] - 4} leaving={0} /> : null}
          {/* varredura de luz na troca */}
          {cur ? (
            <div style={{ position: "absolute", top: 0, bottom: 0, width: 220, left: interpolate(tSwitch, [0, 1], [-260, CONTENT_W + 40]), background: `linear-gradient(90deg, transparent, ${cur.cor}33, transparent)`, opacity: tSwitch < 1 ? 1 : 0 }} />
          ) : null}
        </div>
      </div>

      {/* abas (fora do clip para continuidade com a cena seguinte) */}
      {BANCADAS.map((b, i) => {
        const r = tabRect(i);
        const s = spr(f, fps, 20 + i * 3, 16, 0.7, 140);
        const active = i === k;
        return (
          <div
            key={b.id}
            style={{
              position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: 10, display: "flex", alignItems: "center", gap: 10, paddingLeft: 16,
              fontFamily: F.text, fontWeight: 650, fontSize: 16, color: active ? "#fff" : "rgba(220,230,240,0.62)",
              opacity: s * (1 - exit), transform: `translateY(${(1 - s) * -12}px)`,
            }}
          >
            <div style={{ width: 9, height: 9, borderRadius: 5, background: b.cor, opacity: active ? 1 : 0.6, boxShadow: active ? `0 0 10px ${b.cor}` : undefined }} />
            {b.tab}
          </div>
        );
      })}
      {ind ? (
        <div style={{ position: "absolute", left: ind.x, top: tabRect(0).y, width: ind.w, height: tabRect(0).h, borderRadius: 10, background: "rgba(255,255,255,0.07)", border: `1px solid ${accent}88`, opacity: 1 - exit }}>
          <div style={{ position: "absolute", left: 14, right: 14, bottom: -9, height: 3, borderRadius: 2, background: accent, boxShadow: `0 0 14px ${accent}` }} />
        </div>
      ) : null}

      <AbsoluteFill style={{ opacity: cursorOp }}>
        <Cursor x={cursorPos.x} y={cursorPos.y} press={press} />
      </AbsoluteFill>
      <div style={{ position: "absolute", right: 170, top: 1048, fontFamily: F.mono, fontSize: 13, color: "rgba(124,138,156,0.8)", letterSpacing: 1, opacity: interpolate(f, [40, 60, exitAt - 10, exitAt], [0, 1, 1, 0], clamp) }}>
        Capturas reais das bancadas · Energy Multimodel
      </div>
    </AbsoluteFill>
  );
};
