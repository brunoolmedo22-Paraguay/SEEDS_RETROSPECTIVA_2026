#!/usr/bin/env bash
# Renderiza os frames de direção de arte (R02) em Full HD: último frame de cada composição.
# Uso (a partir de video/):  bash ../FERRAMENTAS/render_frames.sh [composição ...]
set -euo pipefail
cd "$(dirname "$0")/../video"
OUT=../ENTREGAS/missao01_r02/frames
mkdir -p "$OUT"
COMPS=("$@")
if [ ${#COMPS[@]} -eq 0 ]; then
  COMPS=($(npx remotion compositions src/index.ts 2>/dev/null | awk '/^[A-Z]-/{print $1}'))
fi
for c in "${COMPS[@]}"; do
  echo "→ $c"
  npx remotion still src/index.ts "$c" "$OUT/$c.png" --frame=119 >/dev/null 2>&1
done
