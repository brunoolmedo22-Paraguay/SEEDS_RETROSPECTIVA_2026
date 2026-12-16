# Filme — SEEDS · Retrospectiva de desenvolvimentos 2026

**Entrega:** `ENTREGAS/filme/SEEDS_Retrospectiva_2026.mp4`. Formato 1920×1080, 30 fps, H.264 (CRF 18), áudio AAC 192 kbit/s. **Versão 4** (terceira revisão de 16-12-2026, candidata a final): 7.410 frames, cerca de 4 min 7 s.
**Frames de controle:** `ENTREGAS/filme/frames_controle/` (um por cena, em repouso, pouco antes da transição de saída) e `ENTREGAS/filme/contato_filme.png`.

## Revisão v5 — assinatura, capa e água
- **Assinatura de autoria** em todas as cenas, menos a capa e o encerramento (`video/src/final/Assinatura.tsx`, variante "limpa", escolhida entre três propostas em `ENTREGAS/propostas_v5/`). À esquerda ficam os logotipos oficiais do LACA e do GPEnSE, à direita "Eng. Bruno Olmedo" em cinza-escuro. Ela entra na transição capa → objetivos e sai na transição resumo → encerramento. Sobre a água em tela cheia da embarcação, o único fundo escuro do filme, o nome passa a claro e os logotipos ganham um halo claro, para continuarem legíveis.
- **Capa:** o nome cresce (de 28 px para 60 px), entra em preto e se preenche com o gradiente da esquerda para a direita, crescendo levemente. A ordem dos elementos da capa foi mantida (proposta 1).
- **Embarcação:** a malha da água desliza sob o casco, com a cor de cada triângulo presa à água, e o avanço ficou cerca de 3,5× mais rápido. Flocos de espuma passam pela embarcação e se esticam em riscos quando ela acelera. As partículas da esteira acompanham a velocidade da água.

## Revisão v4 — fechamento
- **Sem notas de rodapé:** a pedido do responsável, o filme não exibe mais nenhuma nota cinza de fonte ou natureza do dado. O componente `Fonte` não desenha nada, e as etiquetas "ilustrativo", "simulação offline" e "execução acelerada" foram retiradas. A natureza de cada elemento continua registrada abaixo, em "Integridade do conteúdo animado". Os selos de status que fazem parte da interface do SEEDS (por exemplo "físico não validado") foram mantidos, porque são da aplicação.
- **Novo nexo antes do Energy Multimodel:** "A primeira plataforma permitiu a simulação *individual* das bancadas, sem conversa entre elas."
- **Otimizador → EMS:** a frase "Por isso, o escopo foi ampliado ao desenvolvimento de um *otimizador*." fica na tela para leitura. Depois, os ícones das fontes lançam linhas de energia até um núcleo central, que pulsa e cresce até virar o cartão "EMS hierárquico MILP–MPC" da cena seguinte, na mesma posição.
- **Embarcação:** painel com velocímetro e participação por fonte (FV, PEMFC, bateria), sem números. A embarcação parte, cruza e depois acelera. A demanda segue ~v³, a PEMFC acompanha devagar e a bateria cobre o transitório, por isso a participação da bateria sobe na aceleração. É um perfil ilustrativo, não um resultado de simulação.
- **Resumo** no lugar de "Entregas e próximos passos": "Cumprimos a meta e fomos *além!*". O cartão da meta diz "Modelos implementados e conversando entre si, permitindo a simulação de sistemas elétricos configuráveis". Seguem as entregas: ENCOM 2º melhor artigo · CIM 1º lugar · PEMFC ModelLab · Energy Multimodel · EMS hierárquico MILP–MPC · SEEDS · TCC 10,0.
- **C6 nos resultados:** a curva de importação no PCC passa da rodada sem BESS (C6-A `6f164853`) para a rodada com BESS (C6-B `4713c3e1`). As séries são as gravadas, em degrau por intervalo e sem alisamento (`video/src/data/c6_importacao.json`, com os SHA-256 das planilhas de origem). A faixa da ponta tarifária fica destacada, e a diferença (= descarga da bateria, −200 MW na ponta) aparece em violeta. O eixo vertical do mini gráfico começa em 90 % do mínimo da série com BESS, para a diferença ser legível; não há valores no eixo.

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
| 4 | Do papel ao ambiente virtual | 640 | apple | blocos de equação (abstratos) → código ilustrativo → embarcação renderizada → ambiente em tela cheia, navegação, fluxo de energia conceitual, velocímetro e participação por fonte |
| 5 | De MATLAB/Simulink a Python | 480 | apple | "A implementação passou de MATLAB a Python." + partículas MATLAB → Python; o logotipo voa até a aba do editor; código e curvas geradas |
| 6 | Nexo | 200 | apple | "Estas implementações geraram resultados e produções positivas. Destacamos:" |
| 7 | ENCOM | 300 | apple | cartão "2º melhor artigo" destacado |
| 8 | CIM | 300 | apple | roseta "1º lugar" e reconhecimento ampliado |
| 9 | Nexo | 190 | apple | "O uso de Python permitiu criar plataformas focadas na experiência do usuário." |
| 10 | PEMFC ModelLab | 300 | apple | janela em destaque → curvas de polarização, calibração (Motor 1), bancadas virtuais (Motor 2), base: artigo ENCOM |
| 10b | Nexo | 200 | apple | "A primeira plataforma permitiu a simulação individual das bancadas, sem conversa entre elas." |
| 11 | Energy Multimodel | 720 | cross | o cursor percorre as bancadas; os ícones vão aos cartões do MILP–MPC; "por isso… um *otimizador*"; as fontes se conectam a um núcleo que vira o cartão do EMS |
| 12 | MILP–MPC | 480 | apple | o cartão do EMS e as conexões já estão no lugar; o restante se monta ao redor |
| 13 | SEEDS | 370 | apple | "Para permitir que as fontes conversem entre si, integrando os modelos físicos e o otimizador, foi desenvolvido o [logotipo]" → o logotipo cresce até o slide |
| 14–16 | SEEDS: configurar, Partitura, análise | 330 / 330 / 300 | cross / cross / apple | sem alteração |
| 17 | Nexo | 190 | apple | "O desenvolvimento do SEEDS tornou-se o meu Trabalho de Conclusão de Curso." |
| 18 | TCC | 270 | apple | odômetro 10,0 |
| 19 | Resultados | 420 | apple | C1–C6; no C6, a importação sem BESS passa a com BESS (séries gravadas) |
| 20 | Resumo | 480 | apple | "Cumprimos a meta e fomos além!", cartão da meta e sete entregas |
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
