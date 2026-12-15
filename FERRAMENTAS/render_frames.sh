#!/usr/bin/env bash
# Frames de controle 1920×1080 (PNG) da Missão 01. Uso: bash FERRAMENTAS/render_frames.sh
set -euo pipefail
cd "$(dirname "$0")/../video"
OUT=../ENTREGAS/missao01/frames
mkdir -p "$OUT"
r() { npx remotion still "$1" "$OUT/$2.png" --frame="$3" --image-format=png ${4:+--props=$4} >/dev/null 2>&1 && echo "ok $2"; }
P='{"trilha":false}'
r ProvaConceito 01_capa 186 "$P"
r ProvaConceito 02_em_solar 258 "$P"
r ProvaConceito 03_em_bateria 300 "$P"
r ProvaConceito 04_em_hidrogenio 384 "$P"
r ProvaConceito 05_em_termica 428 "$P"
r ProvaConceito 06_integracao_ems 518 "$P"
r ProvaConceito 07_milp_mpc_horizonte 606 "$P"
r ProvaConceito 08_seeds 680 "$P"
r PropostaENCOM 09_proposta_encom 130
r PropostaTCC 10_proposta_tcc_nota 140
r PropostaEncerramento 11_proposta_encerramento 175
