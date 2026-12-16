# Filme — SEEDS · Retrospectiva de desenvolvimentos 2026

**Entrega:** `ENTREGAS/filme/SEEDS_Retrospectiva_2026.mp4`. Formato 1920×1080, 30 fps, H.264 (CRF 18), áudio AAC 192 kbit/s. **Versão 3** (segunda revisão de 16-12-2026): 6.924 frames, cerca de 3 min 51 s.
**Frames de controle:** `ENTREGAS/filme/frames_controle/` (um por cena, em repouso, pouco antes da transição de saída) e `ENTREGAS/filme/contato_filme.png`.

## Revisão v3 — ritmo de leitura e cenas mais orgânicas
- **Pausas:** cada frase fica na tela o tempo de ser lida. Os nexos passaram de 4 s para 6–7 s, os objetivos ganharam tempo em cada cartão, e a capa passou a 7 s. As pausas sem sentido foram retiradas: na literatura, as três linhas e as colunas entram em fluxo contínuo, e o ModelLab sai da captura mais cedo.
- **O foco** vira o protagonista: as colunas da literatura recuam e a frase "Modelos que possam ser *implementados* em um ambiente de simulação" cresce no centro, em tamanho de título.
- **Do papel ao ambiente virtual:**
  - a embarcação foi refeita (`video/src/final/Embarcacao3D.tsx`) com câmera elevada, casco branco com faixa de linha d'água, convés em réguas de madeira, cabine com janelas, teto de células FV, tanques de H₂ e escotilha da bateria;
  - a água é uma malha low-poly com ondas, reflexo do sol e névoa;
  - depois do render, o ambiente virtual ocupa a tela, a embarcação navega com rastro, e o fluxo de energia (FV, H₂, bateria → motor) se acende.
- **MATLAB → Python:** a frase-ponte "A implementação passou de MATLAB a Python." aparece em cima. Embaixo, o logotipo do MATLAB se desfaz em partículas que se reagrupam no logotipo do Python. As partículas são amostradas dos próprios arquivos oficiais (`video/src/final/particulas_logos.json`), e a transição termina sobre o logotipo original.
- **Energy Multimodel → MILP–MPC:** as frases ficam mais tempo na tela. A palavra "otimizador" fica sozinha e voa até o lugar do título da cena seguinte, onde dá lugar a "EMS hierárquico MILP–MPC".
- **SEEDS:** a frase termina com o logotipo ("…foi desenvolvido o [SEEDS]"), que depois cresce até o seu lugar no slide.
- **TCC:** novo nexo antes do slide: "O desenvolvimento do SEEDS tornou-se o meu *Trabalho de Conclusão de Curso*."

## Revisão v2 — o que mudou e por quê
O conteúdo estava presente, mas a sequência não se entendia. A v2 conduz o espectador pelo raciocínio **o quê → por quê → como**:
- **O quê / por quê:** modelar e implementar os recursos, porque são a base para simular a embarcação movida a hidrogênio verde.
- **Como:** da literatura à implementação. Do papel ao código e ao ambiente virtual, de MATLAB a Python.
- **Resultados:** ENCOM (2º melhor artigo) e CIM (1º lugar).
- **Python e o usuário:** o Python permitiu plataformas focadas no usuário: ModelLab e Energy Multimodel.
- **Ampliação do escopo:** a simulação era individual por recurso, por isso o escopo foi ampliado com o otimizador (MILP–MPC).
- **Integração:** para as fontes conversarem entre si, integrando modelos físicos e otimizador, foi desenvolvido o SEEDS.

**Frases-ponte (nexos)** ligam os blocos: duas cenas próprias e três integradas às cenas do Energy Multimodel e do SEEDS. **Movimento:**
- os títulos são revelados palavra por palavra, com máscara;
- os cartões aparecem grandes no centro, são explicados e encolhem até o seu lugar;
- os widgets sobem com desfoque.

## Estrutura e tempos
A fonte única de tempos é `video/src/filme/timeline.json`. Ela define:
- a duração de cada cena;
- a transição de saída;
- a aproximação lenta da câmera;
- os efeitos sonoros;
- o still correspondente.

Ela é lida pelo Remotion (`src/filme/Filme.tsx`) e pelo gerador da trilha.

| # | Cena | Dur. | Saída | O que conta |
|---|---|---|---|---|
| 1 | Capa | 210 | apple | título palavra por palavra, "2026" no gradiente das fontes |
| 2 | Objetivos | 480 | apple | escopo original em destaque ("por quê?") → encolhe; ampliação (otimizador) em destaque → encolhe; ampliações ao longo do caminho |
| 3 | O que a literatura oferece | 420 | apple | ampla variedade de modelos FV, eólicos e de redes; alguns de baterias (tema recente); quase nada de PEMFC (empíricos). Foco: modelos implementáveis em simulação, que cresce como protagonista |
| 4 | Do papel ao ambiente virtual | 560 | apple | blocos de equação (abstratos) → código ilustrativo → embarcação renderizada → ambiente em tela cheia, navegação e fluxo de energia conceitual |
| 5 | De MATLAB/Simulink a Python | 480 | apple | "A implementação passou de MATLAB a Python." + partículas MATLAB → Python; o logotipo voa até a aba do editor; código e curvas geradas |
| 6 | Nexo | 200 | apple | "Estas implementações geraram resultados e produções positivas. Destacamos:" |
| 7 | ENCOM | 300 | apple | cartão "2º melhor artigo" destacado |
| 8 | CIM | 300 | apple | roseta "1º lugar" e reconhecimento ampliado |
| 9 | Nexo | 190 | apple | "O uso de Python permitiu criar plataformas focadas na experiência do usuário." |
| 10 | PEMFC ModelLab | 300 | apple | janela em destaque → curvas de polarização, calibração (Motor 1), bancadas virtuais (Motor 2), base: artigo ENCOM |
| 11 | Energy Multimodel | 760 | cross | o cursor percorre as bancadas; os ícones vão aos cartões do MILP–MPC; frases "simular de forma *individual*" → "por isso… um *otimizador*", e a palavra voa até o título seguinte |
| 12 | MILP–MPC | 480 | apple | "otimizador" dá lugar ao título "EMS hierárquico MILP–MPC" |
| 13 | SEEDS | 370 | apple | "Para permitir que as fontes conversem entre si, integrando os modelos físicos e o otimizador, foi desenvolvido o [logotipo]" → o logotipo cresce até o slide |
| 14–16 | SEEDS: configurar, Partitura, análise | 330 / 330 / 300 | cross / cross / apple | sem alteração |
| 17 | Nexo | 190 | apple | "O desenvolvimento do SEEDS tornou-se o meu Trabalho de Conclusão de Curso." |
| 18 | TCC | 270 | apple | odômetro 10,0 |
| 19 | Resultados | 360 | apple | C1–C6 |
| 20 | Perspectivas | 270 | apple | entregas e próximos passos |
| 21 | Encerramento | 300 | — | fade para preto |

**Transições** (`Filme.tsx`):
- **apple:** desfoque e escala sutil.
- **cross:** dissolução pura, usada quando a janela do aplicativo continua ou os ícones atravessam a cena.

## Integridade do conteúdo animado
- **Literatura:** a densidade de modelos por tecnologia é **qualitativa**, sem contagem de publicações, e está declarada na tela.
- **Do papel ao ambiente virtual:**
  - as equações são representadas por blocos abstratos, sem nenhuma fórmula legível;
  - o código é ilustrativo e não é o código científico;
  - a embarcação é uma ilustração conceitual em baixa poligonagem, sem escala, e não o projeto da embarcação; a navegação e o fluxo de energia (FV, H₂, bateria → motor) também são conceituais e não representam resultados de simulação. Tudo isso está declarado na tela.
- **Partículas MATLAB → Python:** são amostradas dos arquivos oficiais, só para a transição; a cena termina sobre o logotipo original do Python.
- **Logotipos MATLAB e Python:** são os arquivos oficiais dos repositórios dos titulares (`video/public/img/logos/terceiros/manifesto.json`, com SHA-256), em uso nominativo.
- **CIM:** o 1º lugar foi confirmado pelo responsável na revisão de 16-12-2026 e registrado em `DIRECAO/FATOS_VERIFICADOS.md`.
- **Contagens e modal:** todos os valores finais são os dos slides aprovados. As contagens e o modal de execução interpolam só até os totais reais da rodada C4; o modal declara "execução acelerada no vídeo".
- **Catálogo do SEEDS:** é aberto e fechado sem adicionar equipamentos, porque a C4 é Solar + Bateria + Rede.
- **Partitura:** é revelada sobre os dados gravados, sem alterar nenhuma trajetória.
- **ModelLab:** as curvas dos cartões são ilustrativas (declarado). A base científica é o artigo apresentado no ENCOM 2026.

## Trilha sonora
`FERRAMENTAS/gerar_trilha_filme.py` gera `video/public/audio/trilha_filme.wav` (48 kHz, estéreo). A trilha é **inteiramente original, sintetizada por código** com numpy. Não usa amostras, loops nem obras de terceiros, por isso nenhuma licença externa é necessária.

Composição:
- colchão em Ré lídio a 100 BPM;
- arpejo de colcheias;
- pulso grave das plataformas até a análise do SEEDS, com respiro no TCC;
- efeitos sincronizados pelo `timeline.json`: whoosh em cada transição, cliques do cursor, ticks, digitação, rolagem do odômetro (um tique por dígito, com a mesma curva de easing da animação) e "bloom" nos momentos-chave.

O processo é determinístico (semente fixa). O WAV não é versionado (`.gitignore`) e é regenerado em cerca de 10 s.

## Reproduzir
```bash
# da raiz do repositório
python3 -I FERRAMENTAS/gerar_trilha_filme.py
cd video && npm ci
export REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell   # se não houver download do Chrome
npx remotion render src/index.ts Filme ../ENTREGAS/filme/SEEDS_Retrospectiva_2026.mp4 --codec=h264 --crf=18 --audio-bitrate=192k
cd .. && bash FERRAMENTAS/frames_controle.sh ENTREGAS/filme/SEEDS_Retrospectiva_2026.mp4
```
Pré-visualização: `npx remotion studio` → composição `Filme`; ou, a partir de `video/`, `node scripts/previa_frames.mjs <pasta> 0.5 <frame> …` (vários frames, um único bundle). Os stills dos slides (`npm run frames` → `ENTREGAS/filme/slides/`) são o último frame de cada composição F*.

## Limitações
- As interfaces são reconstruções vetoriais simplificadas e coerentes com as aplicações reais; não são capturas de tela.
- A trilha é funcional e discreta. Uma trilha licenciada ou composta pode substituí-la trocando o arquivo de áudio, desde que respeite os tempos do `timeline.json`.
