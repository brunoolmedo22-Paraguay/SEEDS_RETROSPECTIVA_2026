# Projeto Remotion — SEEDS · Retrospectiva de desenvolvimentos 2026

## Reproduzir (a partir da raiz do repositório)
```bash
# 1. Acervo: descompactar o pacote na raiz e recuperar referências (ver README principal)
python3 FERRAMENTAS/recuperar_referencias.py
# 2. Assets: logotipos fiéis + materiais de divulgação (capa do TCC, CIM26, ENCOM, ModelLab) com manifesto SHA-256
python3 -I FERRAMENTAS/preparar_assets.py
# 3. Dados das bancadas (perfis de exemplo da aplicação → src/data/bancadas.json; já versionado)
python3 -I FERRAMENTAS/preparar_dados_bancadas.py
#    Dados do SEEDS (instantâneas C4/C5 → src/data/c4.json, c5.json; entradas e números oficiais C6 → c6.json; já versionados)
python3 -I FERRAMENTAS/preparar_dados_seeds.py
# 4. Dependências, pré-visualização e frames
cd video && npm ci
npx remotion studio
npm run trilha          # trilha original do filme → public/audio/trilha_filme.wav
npm run filme           # filme completo → ../ENTREGAS/filme/SEEDS_Retrospectiva_2026.mp4
npm run frames          # slides F* → ENTREGAS/filme/slides/*.png
# frames de direção R02: PAT='^[A-C]-' OUT=../ENTREGAS/missao01_r02/frames bash ../FERRAMENTAS/render_frames.sh
```
Em ambiente sem download do Chrome Headless Shell, defina
`REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell` (ou outro Chromium local).

Requisitos: Node 22, Python 3 com Pillow e numpy, `pdftoppm` (poppler).

## Composição do filme
`Filme` (6.924 frames ≈ 3 min 51 s), montada em `src/filme/Filme.tsx` a partir de `src/filme/timeline.json`. Ver `docs/FILME.md`.

## Composições — slides finais (missão 02)
`F01-Capa` … `F17-Encerramento`, registradas em `src/final/index.ts`, cada uma com a duração da cena correspondente do filme; o still é o último frame. Mapa de papéis A/B/C e fontes em `docs/SLIDES_FINAIS.md`.

## Composições (R02 — frames de direção de arte, 120 frames cada, entrada animada)
| ID | Conteúdo |
|---|---|
| `A-Capa`, `A-EnergyMultimodel`, `A-TCC` | Direção A "Luz" |
| `B-Capa`, `B-EnergyMultimodel`, `B-TCC` | Direção B "Editorial" |
| `C-Capa`, `C-EnergyMultimodel`, `C-TCC` | Direção C "Widgets" |
| `A-Encerramento`, `A-MILP-MPC`, `A-Producao-CIM`, `A-Producao-ENCOM` | Frames adicionais na direção recomendada |

## Estrutura
- `src/design/`: sistema visual compartilhado (tokens, movimento, fundo, tipografia, superfícies, janela macOS,
  ícones, gráficos, documentos, logotipos, Energy Multimodel vetorial). Ver `docs/DIRECAO_ARTISTICA.md` §2.
- `src/final/`: slides finais do sistema híbrido (`kit.tsx` com widget C, filete B, janela do SEEDS; `Glyphs.tsx` com curvas qualitativas).
- `src/frames/`: composições das direções A, B, C e frames adicionais (`AExtras.tsx`); A-Capa, B-TCC e A-Encerramento são reutilizados como finais.
- `src/content.ts`: textos oficiais (títulos, nome, processo CNPq) com fonte documentada.
- `src/data/bancadas.json`: perfis de exemplo das bancadas e curvas Solar digitalizadas (gerado).
- `src/data/c4.json`, `c5.json`, `c6.json`: despacho gravado das rodadas C4/C5 (somente leitura das instantâneas) e entradas/números oficiais do C6 (gerados).
- `src/filme/`: o filme (`timeline.json`, `Filme.tsx` com as transições e os nexos, `S_EM.tsx` com a cena animada do Energy Multimodel).
- `src/final/motion2.tsx`: movimento v2 (texto palavra por palavra, cartões em destaque → lugar, cena de nexo); `F_Inicio.tsx` (capa, objetivos, literatura) e `F_Implementacao.tsx` (do papel ao ambiente virtual, MATLAB → Python); `Embarcacao3D.tsx` (embarcação low-poly, água, rastro e fluxo de energia em SVG); `particulas_logos.json` (partículas amostradas dos logotipos oficiais).
- `scripts/previa_frames.mjs`: prévia rápida de vários frames com um único bundle.
- `src/cues.json`: marcações da prova de conceito rejeitada (usado só pelo legado `gerar_trilha.py`).
- Fontes em `public/fonts` (SIL OFL 1.1: Inter, Manrope, Plus Jakarta Sans, JetBrains Mono); ícones `lucide-react` (ISC).
