# Projeto Remotion — SEEDS · Retrospectiva de desenvolvimentos 2026

## Reproduzir (a partir da raiz do repositório)
```bash
# 1. Acervo: descompactar o pacote na raiz e recuperar referências (ver README principal)
python3 FERRAMENTAS/recuperar_referencias.py
# 2. Assets do vídeo (recortes fiéis + manifesto; materiais privados vão para video/public/privado, não versionado)
python3 -I FERRAMENTAS/preparar_assets.py
# 3. Trilha original (sintetizada a partir de video/src/cues.json)
python3 -I FERRAMENTAS/gerar_trilha.py
# 4. Dependências e render
cd video && npm ci
npx remotion studio                       # pré-visualização
npm run render:poc                        # ENTREGAS/missao01/SEEDS_retrospectiva_POC_v1.mp4
npm run frames                            # ENTREGAS/missao01/frames/*.png
```
Em ambiente sem download do Chrome Headless Shell, defina
`REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell` (ou outro Chromium local).

Requisitos: Node 22, Python 3 com Pillow e numpy, `pdftoppm` (poppler) para os materiais privados.

## Composições
| ID | Conteúdo | Duração |
|---|---|---|
| `ProvaConceito` | capa → Energy Multimodel → MILP–MPC → SEEDS | 690 f (23 s) |
| `PropostaENCOM` | bloco 04, ENCOM (requer `privado/`) | 150 f |
| `PropostaTCC` | bloco 07, TCC e nota 10,0 (requer `privado/`) | 150 f |
| `PropostaEncerramento` | bloco 08, encerramento institucional | 180 f |

## Estrutura
- `src/theme.ts`: paleta, fontes e dimensões; `src/anim.ts`: easing, molas e utilitários determinísticos.
- `src/cues.json`: marcações de tempo (fonte única para animação e trilha).
- `src/components/`: `Field` (campo de fundo), `Kinetic`/`Wipe`/`Typed` (tipografia), `LogoPlate` (logos originais).
- `src/scenes/`: `Capa`, `EnergyMultimodel` (+ `ChapterHead`), `Integracao` (+ `SeedsReveal`), frames de proposta.
- `src/recursos.ts`: identidade das bancadas (transcrita das capturas), layout dos cartões e geometria da janela.
- Fontes em `public/fonts` (SIL Open Font License 1.1: Unbounded, Inter, JetBrains Mono).
