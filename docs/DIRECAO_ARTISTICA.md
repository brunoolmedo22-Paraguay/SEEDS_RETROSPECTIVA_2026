# Direção artística — revisão CT-001-R02

A identidade CAMPO (fundo escuro, grade pontilhada, órbitas, Unbounded) foi **rejeitada** e substituída
integralmente (histórico em `DIRECAO_ARTISTICA_CAMPO_REJEITADA.md`). Ficam preservados a recuperação de
materiais, a infraestrutura Remotion, a sequência narrativa aprovada e os desenvolvimentos técnicos.

> **Decisão do responsável (após R02):** sistema **híbrido**. A "Luz" para títulos grandes (capa, abertura do SEEDS, encerramento); C "Widgets" para muito conteúdo e para mostrar aplicativos; B "Editorial" para imagem + texto (fundamentação, artigos, TCC, perspectivas). O mapa completo e a auditoria estão em `docs/SLIDES_FINAIS.md`.

## 1. Estudo de referências (Apple)
Fontes consultadas (o domínio motion.so está bloqueado pela rede do ambiente):
- Apple Human Interface Guidelines — *Materials*, *Windows*, *Typography*, *Motion*, *Color*.
- Cobertura editorial das apresentações de lançamento de macOS/iOS/iPadOS (9to5Mac, MacStories).

O que foi extraído e aplicado:
| Princípio observado | Tradução no sistema R02 |
|---|---|
| Translucidez (materiais, *Liquid Glass*) só na camada **funcional**: barras laterais, controles, cápsulas | `Glass` reservado à barra lateral da janela, ao núcleo EMS e à cápsula de logotipos; conteúdo sempre em material sólido (`Card`) |
| Material mais espesso = texto mais legível | `Glass thick` (78 % branco) quando há texto sobre vidro |
| Janelas com cantos amplos; janela inativa parece mais distante (sombra menor, semáforo cinza) | `Window` com raio ≥ 22 px, sombra em três camadas; prop `inactive` |
| Hierarquia tipográfica forte e poucas famílias; segunda linha de título em cinza | Display 640–800, tracking −0,03 a −0,055 em; secundário `#86868B` |
| Apresentações com um único foco por plano; transições contínuas | Um elemento principal por frame; entradas por mola criticamente amortecida, desfoque progressivo e escala (sem "quique") |
| Ícones vetoriais de traço uniforme em placas arredondadas | `lucide-react` (ISC) + glifo H₂ próprio, placas `squircle` em tom suave ou sólido |

## 2. Sistema visual compartilhado (`video/src/design/`)
| Arquivo | Papel |
|---|---|
| `tokens.ts` | três conjuntos de tokens (A, B, C): fundo, tinta 1/2/3, filetes, superfícies, vidro, destaque, raios, sombras, famílias, peso/tracking do display; cores dos recursos (convenção da Partitura: rede vermelho, FV âmbar, bateria violeta, tarifa ciano, custo cobre, H₂ verde‑azulado, eólica azul, térmica laranja) |
| `motion.ts` | molas `smooth`/`gentle`/`snappy`, `enter()` (subida + desfoque progressivo + opacidade), curvas de *easing* |
| `Stage.tsx` | fundos: A luz difusa com lavagens pastel lentas; B papel quente; C cinza agrupado do iOS |
| `Type.tsx` | Overline (uma por plano), Display, Title, Body, Label, Hair |
| `Surface.tsx` | `Card` (sólido), `Glass` (funcional), `Pill` |
| `Window.tsx` | janela macOS (semáforo, barra de título integrada, barra lateral translúcida), controle segmentado, cursor vetorial |
| `Icons.tsx` | ícones de recurso e genéricos em placas |
| `Charts.tsx` | linhas progressivas por máscara (dados nunca alterados; `null` quebra a linha), degraus, barras que crescem da base, legenda |
| `Doc.tsx` | página real como papel físico (sombra natural, pilha) e página vetorial esquemática |
| `Logos.tsx` | os seis logotipos oficiais com **tamanho ótico** (área visual equalizada, proporção preservada; UFPB com `multiply` por ter fundo branco opaco) |
| `EMApp.tsx` | Energy Multimodel **reconstruído em vetor**: barra lateral com as cinco bancadas, seções em controle segmentado, KPIs e gráfico; dados em `src/data/bancadas.json` |

Fontes (OFL, locais): Inter (A e textos), Manrope (B), Plus Jakarta Sans (C), JetBrains Mono (reserva para código ilustrativo).

## 3. Três direções propostas
As diferenças são de **composição, tipografia, superfície e ritmo**, não de cor.

### A — "Luz" (palco de keynote)
Fundo `#F5F6F8` com luz difusa; composições **centradas**; títulos Inter 640 com segunda parte em cinza; janela
grande flutuando sobre o palco; vidro só na camada funcional (cápsula dos logotipos, barra lateral).
Movimento previsto: câmera virtual sutil, janela que sobe e assenta por mola, elementos compartilhados entre planos.
Frames: `A-Capa`, `A-EnergyMultimodel` (bancada Solar), `A-TCC`.

### B — "Editorial" (papel, grade rígida)
Fundo papel `#FAF9F6`; margens de 120 px; tudo **alinhado à esquerda**; Manrope 720; **filete vertical** de
assinatura (como nas referências CIM26/TCC); índice numerado de capítulos; janela "plana" ancorada à direita.
Movimento previsto: filete que cresce, colunas que se reorganizam, máscaras de revelação.
Frames: `B-Capa`, `B-EnergyMultimodel` (bancada Térmica), `B-TCC` (mais próximo da referência aprovada).

### C — "Widgets" (bento do iOS/iPadOS)
Fundo cinza agrupado `#EEF0F4`; **blocos** brancos de raio 44; blocos de ênfase em azul-marinho; Plus Jakarta Sans
800; números grandes. Movimento previsto: blocos que entram por escala e desfoque e se reorganizam (layout fluido).
Frames: `C-Capa`, `C-EnergyMultimodel` (bancada Hidrogênio, KPIs como widgets), `C-TCC`.

### Recomendação
**A (Luz)** como direção principal: é a mais fiel ao vocabulário das apresentações Apple (palco claro, um foco,
janela flutuante, vidro funcional) e acomoda bem planos editoriais alinhados à esquerda quando o conteúdo pede
(Produção científica). Por isso os frames adicionais foram feitos em A:
`A-Encerramento`, `A-MILP-MPC`, `A-Producao-CIM`, `A-Producao-ENCOM`.
Se a banca preferir B, os mesmos componentes servem com os tokens B (o sistema é parametrizado).

## 4. Integridade dos conteúdos nos frames
- **Energy Multimodel:** KPIs transcritos das capturas reais; gráficos a partir dos **perfis de entrada de exemplo**
  da própria aplicação (térmica 96 × 30 min, PEMFC 7 pontos, bateria 61 × 10 s) e, na Solar, das curvas de saída
  **digitalizadas** da captura real (incerteza de leitura ±10 W). Nota discreta em tela: "Interface reconstruída a
  partir das bancadas reais". Na produção, as curvas Solar devem ser regeneradas executando a bancada sobre
  `PREVISAO_SOLAR_120min_12.csv` (ver `FERRAMENTAS/preparar_dados_bancadas.py`).
- **CIM:** RMSE (18,07; 7,91; 7,89; 7,91 W) e tempos medianos (0,0125; 0,0204; 0,0381; 891,21 µs) do **resumo
  publicado**; texto "Reconhecimento entre os melhores trabalhos" (sem colocação).
- **ENCOM:** título publicado (matriz ABNT v5); etapas qualitativas (sem números do rascunho v3); curva de
  polarização **ilustrativa, sem escala**, rotulada; apresentação oral atribuída a Jorge Javier Gimenez Ledesma;
  "2º melhor artigo — ENCOM 2026".
- **MILP–MPC:** esquema conceitual sem escala; térmica como "modelo disponível · não conectado" (M19/CVU não
  implementado no motor V2); distinção explícita do EMS anterior com metaheurísticas (Marília).
- **TCC:** capa verdadeira (página 1 do documento); 10,0 em cor sólida, vírgula na mesma cor e peso.
- Nome público sempre "SEEDS"; nenhuma foto, certificado ou equação.
