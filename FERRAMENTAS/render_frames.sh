#!/usr/bin/env bash
# Renderiza stills Full HD (último frame de cada composição de 120 frames).
# Uso (a partir de video/):
#   bash ../FERRAMENTAS/render_frames.sh                 → slides finais F* em ENTREGAS/missao02_slides_finais/frames
#   bash ../FERRAMENTAS/render_frames.sh F12-SEEDS-Partitura …
#   PAT='^[A-C]-' OUT=../ENTREGAS/missao01_r02/frames bash ../FERRAMENTAS/render_frames.sh   (frames de direção R02)
set -euo pipefail
cd "$(dirname "$0")/../video"
OUT=${OUT:-../ENTREGAS/missao02_slides_finais/frames}
PAT=${PAT:-'^F[0-9]'}
mkdir -p "$OUT"
COMPS=("$@")
if [ ${#COMPS[@]} -eq 0 ]; then
  COMPS=($(npx remotion compositions src/index.ts 2>/dev/null | awk -v p="$PAT" '$1 ~ p {print $1}'))
fi
for c in "${COMPS[@]}"; do
  echo "→ $c"
  npx remotion still src/index.ts "$c" "$OUT/$c.png" --frame=119 >/dev/null 2>&1 || { echo "falhou: $c"; npx remotion still src/index.ts "$c" "$OUT/$c.png" --frame=119 2>&1 | tail -15; }
done
