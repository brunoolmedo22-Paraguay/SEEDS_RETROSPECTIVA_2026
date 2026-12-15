# Projeto Remotion — SEEDS · Retrospectiva de desenvolvimentos 2026

## Reproduzir (a partir da raiz do repositório)
```bash
# 1. Acervo: descompactar o pacote na raiz e recuperar referências (ver README principal)
python3 FERRAMENTAS/recuperar_referencias.py
# 2. Assets: logotipos fiéis + materiais de divulgação (capa do TCC, CIM26, ENCOM, ModelLab) com manifesto SHA-256
python3 -I FERRAMENTAS/preparar_assets.py
# 3. Dados das bancadas (perfis de exemplo da aplicação → src/data/bancadas.json; já versionado)
python3 -I FERRAMENTAS/preparar_dados_bancadas.py
# 4. Dependências, pré-visualização e frames
cd video && npm ci
npx remotion studio
npm run frames          # ENTREGAS/missao01_r02/frames/*.png (último frame de cada composição)
```
Em ambiente sem download do Chrome Headless Shell, defina
`REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell` (ou outro Chromium local).

Requisitos: Node 22, Python 3 com Pillow e numpy, `pdftoppm` (poppler).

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
- `src/frames/`: composições das direções A, B, C e frames adicionais (`AExtras.tsx`).
- `src/content.ts`: textos oficiais (títulos, nome, processo CNPq) com fonte documentada.
- `src/data/bancadas.json`: perfis de exemplo das bancadas e curvas Solar digitalizadas (gerado).
- `src/cues.json`: marcações da prova de conceito rejeitada (usado só por `gerar_trilha.py`; será refeito).
- Fontes em `public/fonts` (SIL OFL 1.1: Inter, Manrope, Plus Jakarta Sans, JetBrains Mono); ícones `lucide-react` (ISC).
