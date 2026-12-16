#!/usr/bin/env bash
# Extrai frames de controle do MP4 do filme (um por cena, com a cena em repouso pouco antes da transição de saída) e monta uma folha de contato.
# Uso (a partir da raiz): bash FERRAMENTAS/frames_controle.sh ENTREGAS/filme/SEEDS_Retrospectiva_2026.mp4
set -euo pipefail
cd "$(dirname "$0")/.."
MP4=${1:-ENTREGAS/filme/SEEDS_Retrospectiva_2026.mp4}
OUT=${OUT:-ENTREGAS/filme/frames_controle}
mkdir -p "$OUT"
python3 -I - "$MP4" "$OUT" <<'PY'
import json, subprocess, sys
mp4, out = sys.argv[1], sys.argv[2]
t = json.load(open("video/src/filme/timeline.json"))
s = 0; marks = []
for i, c in enumerate(t["cenas"]):
    tr = (c.get("trans", t["trans"]) if c["saida"] else 0)
    # cena em repouso, antes da transição/fade final (nas cenas "cross" a última frase termina pouco antes da dissolução)
    end = s + c["dur"] - tr - (12 if c["saida"] == "cross" else 40) if c["saida"] else s + c["dur"] - 80
    marks.append((f"{i+1:02d}_{c['id']}", end))
    s += c["dur"] - tr
for name, fr in marks:
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{fr/30:.4f}", "-i", mp4, "-frames:v", "1", f"{out}/{name}.png"], check=True)
    print(name, fr)
PY
python3 -I - "$OUT" <<'PY'
import sys, glob
from PIL import Image, ImageDraw, ImageFont
out = sys.argv[1]; fs = sorted(glob.glob(f"{out}/[0-9]*.png"))
W, H, C = 640, 360, 3
im = Image.new("RGB", (W * C, (H + 36) * ((len(fs) + C - 1) // C)), "white"); d = ImageDraw.Draw(im)
try: font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 20)
except OSError: font = ImageFont.load_default()
for i, f in enumerate(fs):
    x, y = (i % C) * W, (i // C) * (H + 36)
    im.paste(Image.open(f).convert("RGB").resize((W, H), Image.LANCZOS), (x, y + 36))
    d.text((x + 10, y + 8), f.split("/")[-1][:-4], fill="black", font=font)
im.save(f"{out}/../contato_filme.png"); print("folha de contato:", f"{out}/../contato_filme.png")
PY
