"""Trilha sonora ORIGINAL sintetizada por código (sem amostras de terceiros → sem licença externa).

Uso: python3 -I FERRAMENTAS/gerar_trilha.py [saida.wav]
Lê as marcações de video/src/cues.json (mesma fonte da animação) e gera um WAV 48 kHz estéreo:
  - colchão harmônico (Ré lídio: Dmaj9 → Bm9 → Gmaj7♯11 → Aadd9), osciladores dessintonizados e filtrados;
  - pulso grave a 100 BPM a partir da Energy Multimodel e marcação leve de tempo;
  - efeitos de interface sincronizados (digitação, cliques de aba, whoosh, plucks, ticks, "bloom" do SEEDS);
  - reverberação por convolução com resposta sintética.
Determinístico (semente fixa).
"""
from pathlib import Path
import json, sys, wave
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
cues = json.loads((ROOT / "video/src/cues.json").read_text(encoding="utf-8"))
SR = 48000
FPS = cues["fps"]
DUR = cues["total"] / FPS + 0.6
N = int(DUR * SR)
rng = np.random.default_rng(2026)
t = np.arange(N) / SR
L = np.zeros(N); R = np.zeros(N)
fr = lambda f: int(f / FPS * SR)
midi = lambda m: 440.0 * 2 ** ((m - 69) / 12)


def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR)
    y = np.empty_like(x); acc = 0.0
    # filtro de um polo (vetorizado por blocos é desnecessário para este tamanho)
    for i in range(len(x)):
        acc = (1 - a) * x[i] + a * acc
        y[i] = acc
    return y


def env_adsr(n, a, d, s, r):
    e = np.ones(n) * s
    na, nd, nr = int(a * SR), int(d * SR), int(r * SR)
    na = min(na, n); e[:na] = np.linspace(0, 1, na, endpoint=False)
    nd = min(nd, n - na); e[na:na + nd] = np.linspace(1, s, nd, endpoint=False)
    if nr > 0: e[-nr:] *= np.linspace(1, 0, nr)
    return e


def add(sig, start, gain=1.0, pan=0.0):
    s = max(0, start); e = min(N, start + len(sig))
    if e <= s: return
    seg = sig[s - start:e - start] * gain
    L[s:e] += seg * np.sqrt(0.5 * (1 - pan)); R[s:e] += seg * np.sqrt(0.5 * (1 + pan))


# ------------------------------------------------------------------ colchão harmônico
chords = [[50, 57, 61, 64, 66, 69], [47, 54, 57, 61, 62, 66], [43, 50, 54, 57, 61, 62], [45, 52, 57, 59, 64, 66]]
seg = DUR / len(chords)
pad = np.zeros(N)
for ci, ch in enumerate(chords):
    s0 = int(ci * seg * SR); n = int((seg + 1.6) * SR)
    tt = np.arange(n) / SR
    tone = np.zeros(n)
    for m in ch:
        for det in (-0.07, 0.0, 0.06):
            f0 = midi(m) * 2 ** (det / 12)
            ph = rng.uniform(0, 2 * np.pi)
            # onda "saw" suave por soma de 6 harmônicos
            tone += sum(np.sin(2 * np.pi * f0 * k * tt + ph * k) / k ** 1.4 for k in range(1, 7))
    tone *= env_adsr(n, 1.4, 0.5, 0.85, 1.6) / (len(ch) * 3)
    e = min(N, s0 + n); pad[s0:e] += tone[: e - s0]
pad = lowpass(pad, 1400)
swell = np.clip(t / 2.5, 0, 1) * np.clip((DUR - t) / 1.2, 0, 1)
add(pad * swell, 0, 0.34)

# ------------------------------------------------------------------ pulso (a partir da Energy Multimodel)
bpm = 100; beat = 60 / bpm
start_pulse = cues["em"]["from"] / FPS
end_pulse = (cues["integ"]["from"] + 168) / FPS
k = 0
while start_pulse + k * beat < end_pulse:
    t0 = start_pulse + k * beat
    n = int(0.45 * SR); tt = np.arange(n) / SR
    f = 52 * np.exp(-tt * 9) + 44
    kick = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 7.5)
    add(kick, int(t0 * SR), 0.42)
    # marcação leve no contratempo
    nh = int(0.05 * SR)
    hat = rng.standard_normal(nh) * np.exp(-np.arange(nh) / SR * 90)
    hat = hat - lowpass(hat, 6000)
    add(hat, int((t0 + beat / 2) * SR), 0.05, pan=0.35 if k % 2 else -0.35)
    k += 1

# ------------------------------------------------------------------ efeitos sincronizados
def bell(freq, dur=1.6, bright=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    s = (np.sin(2 * np.pi * freq * tt) + 0.35 * bright * np.sin(2 * np.pi * freq * 2.76 * tt) * np.exp(-tt * 6)
         + 0.2 * bright * np.sin(2 * np.pi * freq * 5.4 * tt) * np.exp(-tt * 12))
    return s * np.exp(-tt * 3.2) * np.minimum(1, tt / 0.004)


def click():
    n = int(0.06 * SR); tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * 2200 * tt) * np.exp(-tt * 140) + 0.4 * rng.standard_normal(n) * np.exp(-tt * 300)
    return s


def whoosh(dur=0.9):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = rng.standard_normal(n)
    sweep = lowpass(x, 3500) - lowpass(x, 300)
    envw = np.sin(np.pi * tt / dur) ** 2
    return sweep * envw


def riser(dur=1.5):
    n = int(dur * SR); tt = np.arange(n) / SR
    x = rng.standard_normal(n)
    return (x - lowpass(x, 1200)) * (tt / dur) ** 2.5


def typing(n_keys=16, span=1.4):
    out = np.zeros(int((span + 0.2) * SR))
    for i in range(n_keys):
        p = int((i * span / n_keys + rng.uniform(-0.02, 0.02)) * SR)
        c = click() * rng.uniform(0.35, 0.7)
        out[max(0, p):max(0, p) + len(c)] += c[: len(out) - max(0, p)]
    return out


plucks = [69, 73, 76, 78, 81]
pi_ = 0
for h in cues["hits"]:
    s = fr(h["f"]); tp = h["tipo"]
    if tp == "swell":
        add(riser(2.2)[::-1] * 0.5, s, 0.12)
    elif tp == "type":
        add(typing(), s, 0.10, pan=-0.2)
    elif tp == "soft":
        add(bell(midi(74), 2.4, 0.6), s, 0.10, pan=0.3)
    elif tp == "rise":
        add(riser(1.5), s, 0.10)
    elif tp == "whoosh":
        add(whoosh(1.0), s - int(0.35 * SR), 0.22)
    elif tp == "click":
        add(click(), s - int(0.01 * SR), 0.20, pan=0.15)
        add(bell(midi(81 + (h["f"] // 44) % 3 * 2), 0.5, 0.3), s, 0.05)
    elif tp == "pluck":
        add(bell(midi(plucks[pi_ % len(plucks)]), 1.4, 0.8), s, 0.11, pan=-0.5 + 0.25 * pi_); pi_ += 1
    elif tp == "tick":
        n = int(0.09 * SR); tt = np.arange(n) / SR
        add(np.sin(2 * np.pi * 1250 * tt) * np.exp(-tt * 60), s, 0.10, pan=0.25)
    elif tp == "bloom":
        n = int(3.6 * SR); tt = np.arange(n) / SR
        bl = sum(bell(midi(m), 3.6, 0.5) for m in [62, 66, 69, 73, 76, 81])
        boom = np.sin(2 * np.pi * (40 + 30 * np.exp(-tt * 6)) * tt) * np.exp(-tt * 2.2)
        add(bl, s, 0.09); add(boom, s, 0.45); add(riser(0.8), s - int(0.8 * SR), 0.10)

# ------------------------------------------------------------------ reverberação (convolução)
ir_n = int(2.4 * SR); tt = np.arange(ir_n) / SR
irL = rng.standard_normal(ir_n) * np.exp(-tt * 2.6); irR = rng.standard_normal(ir_n) * np.exp(-tt * 2.6)
irL /= np.sqrt((irL ** 2).sum()); irR /= np.sqrt((irR ** 2).sum())


def conv(x, ir):
    m = len(x) + len(ir) - 1; nfft = 1 << (m - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, nfft) * np.fft.rfft(ir, nfft), nfft)[: len(x)]


wetL = conv(L, irL); wetR = conv(R, irR)
outL = L * 0.82 + wetL * 0.28; outR = R * 0.82 + wetR * 0.28
fade = np.clip((DUR - t) / 0.8, 0, 1)
out = np.stack([outL * fade, outR * fade], 1)
out = np.tanh(out * 1.1)
out *= 0.89 / np.abs(out).max()
dest = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "video/public/audio/trilha_poc.wav"
dest.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(dest), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((out * 32767).astype("<i2").tobytes())
print("trilha:", dest.relative_to(ROOT) if dest.is_relative_to(ROOT) else dest, f"{DUR:.2f}s")
