# Filme — SEEDS · Retrospectiva de desenvolvimentos 2026

**Entrega:** `ENTREGAS/filme/SEEDS_Retrospectiva_2026.mp4`. Formato 1920×1080, 30 fps, H.264 (CRF 18), áudio AAC 192 kbit/s. Duração 5.210 frames, cerca de 2 min 54 s.
**Frames de controle:** `ENTREGAS/filme/frames_controle/` (um por cena, em repouso, pouco antes da transição de saída) e `ENTREGAS/filme/contato_filme.png`.

O filme anima os 17 slides finais aprovados na missão 02. Desenho, textos e dados são os mesmos. O que muda:
- o tempo de entrada de cada elemento, distribuído pela duração da cena;
- as transições;
- as interações de interface;
- a trilha.

## Estrutura e tempos
A fonte única de tempos é `video/src/filme/timeline.json`. Ela define:
- a duração de cada cena;
- a transição de saída;
- a aproximação lenta da câmera (*drift*);
- os efeitos sonoros.

Ela é lida pelo Remotion (`src/filme/Filme.tsx`) e pelo gerador da trilha. As transições se sobrepõem às cenas vizinhas: 24 frames por padrão, 20 entre Energy Multimodel e MILP–MPC.

| # | Cena | Bloco | Dur. (frames) | Saída | Animação no filme |
|---|---|---|---|---|---|
| 1 | Capa | 01 | 260 | apple | entrada A, logotipos |
| 2 | Objetivos | 01 | 360 | apple | escopo original → ampliação, hierarquia em escadinha |
| 3 | Fundamentação | 02 | 390 | apple | artigos por tecnologia, lacunas PEMFC tracejadas |
| 4 | Computacional | 02 | 330 | apple | código ilustrativo digitado, curvas qualitativas |
| 5 | ENCOM | 03 | 330 | apple | slides oficiais, etapas |
| 6 | CIM | 03 | 300 | apple | barras RMSE/tempo, reconhecimento |
| 7 | ModelLab | 03 | 300 | apple | fluxo, ajuste da curva |
| 8 | Energy Multimodel | 04 | 480 | cross | o cursor percorre as cinco bancadas; os ícones se desprendem e pousam nos cartões do MILP–MPC |
| 9 | MILP–MPC | 05 | 480 | apple | recursos conectados ao EMS, janelas do horizonte MPC avançando, atribuição Marília → contribuição própria |
| 10 | SEEDS (abertura) | 06 | 200 | apple | logotipo oficial, fluxo do aplicativo |
| 11 | SEEDS · configurar | 06 | 330 | cross | o cursor abre e fecha o catálogo e executa a missão; o modal conta janelas MPC 0→96 e resoluções MILP 0→1.540 e termina em R$ 865,03 |
| 12 | SEEDS · Partitura | 06 | 330 | cross | despacho real C4 revelado da 00:00 às 23:45; inspetor do intervalo 18:00–18:15 |
| 13 | SEEDS · análise | 06 | 300 | apple | comparador com contagem progressiva até os valores das telas reais |
| 14 | TCC | 06 (fim) | 270 | apple | nota em odômetro mecânico, terminando em "10,0" |
| 15 | Resultados | 07 | 360 | apple | C1–C6 em sequência, curvas reais C4/C5, entrada C6 |
| 16 | Perspectivas | 07 | 270 | apple | entregas e perspectivas tracejadas |
| 17 | Encerramento | 08 | 300 | — | fade para preto |

**Transições** (`Filme.tsx`):
- **apple:** a cena que sai cresce 3,5 % e desfoca; a que entra assenta de 98,5 % para 100 % ganhando nitidez.
- **cross:** dissolução pura. É usada quando a mesma janela do aplicativo continua (SEEDS) ou quando os ícones atravessam a cena (Energy Multimodel → MILP–MPC). O título da cena que sai some antes, e o da que entra aparece depois, para não sobrepor texto.

## Integridade do conteúdo animado
- **Valores finais:** todos os valores finais exibidos são os dos slides aprovados. As contagens progressivas e o modal de execução só interpolam até os totais reais da rodada C4 (96 janelas, 1.540 resoluções MILP, R$ 865,03). O modal declara "execução acelerada no vídeo"; a rodada real levou 101 s.
- **Catálogo do SEEDS:** o catálogo é aberto e fechado sem adicionar equipamentos. A rodada C4 é Solar + Bateria + Rede, e o vídeo não inventa uma configuração.
- **Bancadas do Energy Multimodel:** a bancada eólica mostra o perfil de exemplo da própria aplicação (Nordex N117/2400, exemplo sintético). A nota de rodapé diz "perfis de exemplo das próprias bancadas".
- **Partitura:** é revelada da esquerda para a direita sobre os dados gravados. Nenhuma trajetória é alterada.
- **Nota do TCC:** o odômetro usa a mesma cor e tipografia do slide aprovado e assenta exatamente em "10,0".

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
Para pré-visualizar, execute `npx remotion studio` e selecione a composição `Filme`. Os stills dos slides finais (`npm run frames`) são o último frame de cada composição F*, que agora tem a duração da cena correspondente.

## Limitações
- As interfaces são reconstruções vetoriais simplificadas e coerentes com as aplicações reais; não são capturas de tela.
- A trilha é funcional e discreta. Uma trilha licenciada ou composta pode substituí-la trocando o arquivo de áudio, desde que respeite os tempos do `timeline.json`.
