"""Trilha ORIGINAL do filme, sintetizada por código (sem amostras nem obras de terceiros → nenhuma licença externa).

Uso (a partir da raiz do repositório):
    python3 -I FERRAMENTAS/gerar_trilha_filme.py [saida.wav]
Saída padrão: video/public/audio/trilha_filme.wav (48 kHz, estéreo, 16 bits).

Lê video/src/filme/timeline.json — a mesma fonte de tempos que o Remotion usa — e gera:
  · colchão harmônico em Ré lídio (Dmaj9 → Bm9 → Gmaj7♯11 → Aadd9), dois compassos por acorde, 100 BPM;
  · arpejo de "plucks" (colcheias) da abertura até as perspectivas, mais brilhante nas plataformas;
  · pulso grave + baixo + marcação leve das plataformas (Energy Multimodel) até a análise do SEEDS;
    respiro no TCC; pulso leve nos resultados; resolução no encerramento;
  · efeitos de interface sincronizados: whoosh em cada transição, cliques do cursor, ticks, digitação,
    rolagem do odômetro (um tique por dígito, mesma curva de easing da animação), "bloom" nos momentos-chave;
  · reverberação por convolução com resposta sintética.
Determinístico (semente fixa). Apenas numpy (sem scipy): filtros aplicados no domínio da frequência.
"""
from pathlib import Path
import json, sys, wave
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
TL = json.loads((ROOT / "video/src/filme/timeline.json").read_text(encoding="utf-8"))
SR = 48000
FPS = TL["fps"]
cenas = TL["cenas"]
trans = lambda c: (c.get("trans", TL["trans"]) if c["saida"] else 0)
ini = [0]
for c in cenas[:-1]:
    ini.append(ini[-1] + c["dur"] - trans(c))
TOTAL = ini[-1] + cenas[-1]["dur"]
START = {c["id"]: s for c, s in zip(cenas, ini)}
DUR = TOTAL / FPS
N = int(DUR * SR) + SR // 2
rng = np.random.default_rng(2026)
t = np.arange(N) / SR
L = np.zeros(N); R = np.zeros(N)
fr = lambda f: int(round(f / FPS * SR))
midi = lambda m: 440.0 * 2 ** ((m - 69) / 12)
BEAT = 60 / 100


def filt(x, lo=None, hi=None):
    """Passa-baixa (hi) e/ou passa-alta (lo) de 2ª ordem, fase zero, via FFT."""
    n = len(x); nfft = 1 << (n + 4096 - 1).bit_length()
    X = np.fft.rfft(x, nfft); f = np.fft.rfftfreq(nfft, 1 / SR)
    H = np.ones_like(f)
    if hi: H /= np.sqrt(1 + (f / hi) ** 4)
    if lo: H *= (f / lo) ** 2 / np.sqrt(1 + (f / lo) ** 4)
    return np.fft.irfft(X * H, nfft)[:n]


def env_adsr(n, a, d, s, r):
    e = np.ones(n) * s
    na, nd, nr = min(int(a * SR), n), int(d * SR), int(r * SR)
    e[:na] = np.linspace(0, 1, na, endpoint=False)
    nd = min(nd, n - na); e[na:na + nd] = np.linspace(1, s, nd, endpoint=False)
    if nr > 0: e[-nr:] *= np.linspace(1, 0, nr)
    return e


def add(sig, start, gain=1.0, pan=0.0):
    s = max(0, start); e = min(N, start + len(sig))
    if e <= s: return
    seg = sig[s - start:e - start] * gain
    L[s:e] += seg * np.sqrt(0.5 * (1 - pan)); R[s:e] += seg * np.sqrt(0.5 * (1 + pan))


def curve(points):
    """Automação de ganho por pontos (frame absoluto, valor)."""
    xs = [fr(p[0]) for p in points]; ys = [p[1] for p in points]
    return np.interp(np.arange(N), xs, ys)


# ------------------------------------------------------------------ harmonia
CHORDS = [[50, 57, 61, 64, 66, 69], [47, 54, 57, 61, 62, 66], [43, 50, 54, 57, 61, 62], [45, 52, 57, 59, 64, 66]]
ROOTS = [38, 35, 31, 33]
BAR = 4 * BEAT; CH_LEN = 2 * BAR  # 2 compassos por acorde
chord_at = lambda tt: int(tt // CH_LEN) % 4

# colchão: cada acorde sintetizado uma vez e reaproveitado (overlap-add)
pad_tones = []
for ch in CHORDS:
    n = int((CH_LEN + 2.0) * SR); tt = np.arange(n) / SR
    tone = np.zeros(n)
    for m in ch:
        for det in (-0.08, 0.0, 0.07):
            f0 = midi(m) * 2 ** (det / 12); ph = rng.uniform(0, 2 * np.pi)
            tone += sum(np.sin(2 * np.pi * f0 * k * tt + ph * k) / k ** 1.5 for k in range(1, 6))
    tone *= env_adsr(n, 1.6, 0.6, 0.85, 2.0) / (len(ch) * 3)
    pad_tones.append(tone)
pad = np.zeros(N)
k = 0
while k * CH_LEN < DUR:
    s0 = int(k * CH_LEN * SR); tone = pad_tones[k % 4]
    e = min(N, s0 + len(tone)); pad[s0:e] += tone[: e - s0]; k += 1
pad = filt(pad, hi=1500)
g_pad = curve([(0, 0), (40, 0.30), (START["em"], 0.30), (START["em"] + 60, 0.24), (START["tcc"], 0.24), (START["tcc"] + 30, 0.34),
               (START["resultados"], 0.30), (TOTAL - 60, 0.30), (TOTAL, 0.0)])
L += pad * g_pad * 0.7071; R += pad * g_pad * 0.7071


def bell(freq, dur=1.6, bright=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    s = (np.sin(2 * np.pi * freq * tt) + 0.35 * bright * np.sin(2 * np.pi * freq * 2.76 * tt) * np.exp(-tt * 6)
         + 0.2 * bright * np.sin(2 * np.pi * freq * 5.4 * tt) * np.exp(-tt * 12))
    return s * np.exp(-tt * 3.2) * np.minimum(1, tt / 0.004)


_cache = {}
def pluck(m, dur=0.9):
    if m not in _cache:
        n = int(dur * SR); tt = np.arange(n) / SR; f0 = midi(m)
        s = sum(np.sin(2 * np.pi * f0 * k * tt) * np.exp(-tt * (5 + 3 * k)) / k for k in range(1, 6))
        _cache[m] = s * np.minimum(1, tt / 0.003)
    return _cache[m]


# ------------------------------------------------------------------ arpejo (colcheias)
ARP = [0, 2, 4, 5, 3, 4, 2, 1]
a0, a1 = START["objetivos"], START["encerramento"] + 60
g_arp = curve([(a0, 0), (a0 + 90, 0.05), (START["em"], 0.06), (START["em"] + 60, 0.085), (START["tcc"] - 10, 0.085), (START["tcc"] + 20, 0.0),
               (START["resultados"], 0.0), (START["resultados"] + 60, 0.06), (a1, 0.0)])
i = 0
while (i * BEAT / 2) * FPS < a1:
    tt0 = i * BEAT / 2; s = int(tt0 * SR)
    if tt0 * FPS >= a0 and g_arp[min(s, N - 1)] > 0.001:
        ch = CHORDS[chord_at(tt0)]
        m = ch[ARP[i % 8]] + 12
        add(pluck(m) * g_arp[min(s, N - 1)], s, 1.0, pan=0.45 * np.sin(i * 0.7))
    i += 1

# ------------------------------------------------------------------ pulso: bumbo + baixo + marcação
def kick():
    n = int(0.45 * SR); tt = np.arange(n) / SR
    f = 52 * np.exp(-tt * 9) + 44
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 7.5)


KICK = kick()
hat_n = int(0.05 * SR)
p0, p1 = START["em"] + 40, START["tcc"] - 6
g_kick = curve([(p0 - 1, 0), (p0, 0.36), (START["analise"] + 200, 0.36), (p1, 0.0), (START["resultados"] + 30, 0.0),
                (START["resultados"] + 31, 0.22), (START["perspectivas"] + 200, 0.22), (START["encerramento"], 0.0)])
k = int(np.ceil(p0 / FPS / BEAT))
while k * BEAT * FPS < START["encerramento"]:
    t0 = k * BEAT; s = int(t0 * SR); g = g_kick[min(s, N - 1)]
    if g > 0.001:
        add(KICK, s, g)
        root = ROOTS[chord_at(t0)]
        n = int(BEAT * 0.9 * SR); tt = np.arange(n) / SR
        bass = (np.sin(2 * np.pi * midi(root) * tt) + 0.3 * np.sin(2 * np.pi * midi(root) * 2 * tt)) * np.exp(-tt * 3.0) * np.minimum(1, tt / 0.01)
        add(bass, s, g * 0.55)
        hat = rng.standard_normal(hat_n) * np.exp(-np.arange(hat_n) / SR * 90)
        add(filt(hat, lo=6000), int((t0 + BEAT / 2) * SR), g * 0.16, pan=0.35 if k % 2 else -0.35)
    k += 1

# ------------------------------------------------------------------ efeitos
def click():
    n = int(0.06 * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * 2200 * tt) * np.exp(-tt * 140) + 0.4 * rng.standard_normal(n) * np.exp(-tt * 300)


def tick(freq=1250):
    n = int(0.09 * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * freq * tt) * np.exp(-tt * 60)


def whoosh(dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = filt(rng.standard_normal(n), lo=300, hi=3200)
    return x * np.sin(np.pi * tt / dur) ** 2


def riser(dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    return filt(rng.standard_normal(n), lo=1200) * (tt / dur) ** 2.5


def bezier(x1, y1, x2, y2):
    """Easing cúbico (mesma definição de Easing.bezier do Remotion)."""
    def f(x):
        u = np.clip(x, 0, 1)
        for _ in range(30):  # Newton sobre a coordenada x
            bx = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u ** 2 * x2 + u ** 3 - x
            dx = 3 * (1 - u) ** 2 * x1 + 6 * (1 - u) * u * (x2 - x1) + 3 * u ** 2 * (1 - x2)
            u = np.clip(u - bx / np.maximum(dx, 1e-6), 0, 1)
        return 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u ** 2 * y2 + u ** 3
    return f


OUTQUINT = bezier(0.22, 1, 0.36, 1)

# whoosh centrado em cada transição
for c, s in zip(cenas, ini):
    if not c["saida"]: continue
    tr = trans(c); mid = s + c["dur"] - tr / 2
    d = 1.0 if c["saida"] == "apple" else 0.7
    add(whoosh(d), fr(mid) - int(d / 2 * SR), 0.16 if c["saida"] == "apple" else 0.07, pan=0.0)

for c, s in zip(cenas, ini):
    for h in c["hits"]:
        a = fr(s + h["f"]); tp = h["tipo"]
        if tp == "click":
            add(click(), a - int(0.01 * SR), 0.22, pan=0.15)
            add(bell(midi(81 + (h["f"] // 40) % 3 * 2), 0.5, 0.3), a, 0.05)
        elif tp == "tick":
            add(tick(), a, 0.08, pan=0.25)
        elif tp == "bell":
            add(bell(midi(78), 2.4, 0.7), a, 0.10, pan=-0.2); add(bell(midi(85), 2.0, 0.5), a + int(0.09 * SR), 0.06, pan=0.3)
        elif tp == "riser":
            add(riser(1.5), a, 0.10)
        elif tp == "typing":
            b = fr(s + h["ate"]); p = a
            while p < b:
                add(click() * rng.uniform(0.35, 0.7), p, 0.09, pan=-0.2); p += int(rng.uniform(0.07, 0.13) * SR)
        elif tp == "roll":
            # um tique por dígito da última coluna do odômetro (30 dígitos, 70 frames, atraso 12) — mesma curva da animação
            f0 = s + h["f"] + 12; frames = np.arange(0, 70.0, 0.05)
            pos = np.floor(30 * OUTQUINT(frames / 70))
            for j in np.nonzero(np.diff(pos) > 0)[0]:
                add(tick(1900), fr(f0 + frames[j + 1]), 0.05, pan=0.2)
        elif tp == "soft":
            add(bell(midi(74), 2.4, 0.6), a, 0.07, pan=0.25)
        elif tp == "whoosh_s":
            add(whoosh(0.6), a - int(0.3 * SR), 0.07)
        elif tp == "riser_s":
            add(riser(1.0), a, 0.06)
        elif tp == "shine":
            add(bell(midi(88), 1.2, 0.4), a, 0.035, pan=0.4); add(bell(midi(93), 1.0, 0.3), a + int(0.08 * SR), 0.03, pan=0.5)
        elif tp == "drops":
            b = fr(s + h["ate"]); p = a; j = 0
            while p < b:
                add(tick(700 + 140 * (j % 4)) * rng.uniform(0.5, 1.0), p, 0.05, pan=-0.4 + 0.2 * (j % 5)); p += int(rng.uniform(0.09, 0.15) * SR); j += 1
        elif tp == "bloom_s":
            n = int(2.6 * SR); tt = np.arange(n) / SR
            add(sum(bell(midi(m), 2.6, 0.4) for m in [69, 73, 76, 81]), a, 0.05)
            add(np.sin(2 * np.pi * (44 + 24 * np.exp(-tt * 6)) * tt) * np.exp(-tt * 2.6), a, 0.18)
        elif tp == "bloom":
            n = int(3.6 * SR); tt = np.arange(n) / SR
            bl = sum(bell(midi(m), 3.6, 0.5) for m in [62, 66, 69, 73, 76, 81])
            boom = np.sin(2 * np.pi * (40 + 30 * np.exp(-tt * 6)) * tt) * np.exp(-tt * 2.2)
            add(bl, a, 0.08); add(boom, a, 0.36); add(riser(0.8), a - int(0.8 * SR), 0.08)

# acorde final (Dmaj9) no encerramento
n = int(5.5 * SR)
fin = sum(bell(midi(m), 5.5, 0.35) for m in [50, 57, 62, 66, 69, 76])
add(fin, fr(START["encerramento"] + 20), 0.07)

# ------------------------------------------------------------------ reverberação e master
ir_n = int(2.4 * SR); tt = np.arange(ir_n) / SR
irL = rng.standard_normal(ir_n) * np.exp(-tt * 2.6); irR = rng.standard_normal(ir_n) * np.exp(-tt * 2.6)
irL /= np.sqrt((irL ** 2).sum()); irR /= np.sqrt((irR ** 2).sum())


def conv(x, ir):
    m = len(x) + len(ir) - 1; nfft = 1 << (m - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, nfft) * np.fft.rfft(ir, nfft), nfft)[: len(x)]


outL = L * 0.82 + conv(L, irL) * 0.28; outR = R * 0.82 + conv(R, irR) * 0.28
fade = np.clip(t / 0.4, 0, 1) * np.clip((TOTAL / FPS - t) / 1.6, 0, 1)
out = np.stack([outL * fade, outR * fade], 1)
out = np.tanh(out * 1.2)
out *= 0.89 / np.abs(out).max()
out = out[: int(TOTAL / FPS * SR)]
dest = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "video/public/audio/trilha_filme.wav"
dest.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(dest), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((out * 32767).astype("<i2").tobytes())
print("trilha:", dest, f"{TOTAL / FPS:.2f} s · {TOTAL} frames")
