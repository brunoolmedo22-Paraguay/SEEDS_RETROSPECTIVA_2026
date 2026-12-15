> **REJEITADA na revisão CT-001-R02.** Mantida apenas como histórico. A direção vigente está em `docs/DIRECAO_ARTISTICA.md`.

# Direção artística — "CAMPO"

## Ideia central
Uma retrospectiva de **conexões**. Cada desenvolvimento é um nó que se liga ao seguinte: artigos viram código, código vira bancada, bancadas viram módulos, módulos se ligam a um gerenciador, e o gerenciador vira o **SEEDS**. O próprio emblema do SEEDS é uma árvore de circuito, e o filme inteiro "cresce" assim.

O fio condutor visual é um **campo de medição escuro** (grade de pontos com deriva lenta) atravessado por linhas de energia no gradiente do emblema SEEDS (verde → petróleo → azul). Nada surge do nada: janelas se abrem a partir de uma linha, abas se desprendem e viram módulos, ligações se desenham e conduzem pulsos.

Ruptura deliberada com o vídeo da curva de pato (preto puro, títulos digitados em branco): aqui há tipografia larga e cinética, cor por recurso, profundidade (perspectiva em documentos), interfaces vivas e sound design sincronizado.

## Paleta
| Papel | Cor |
|---|---|
| Fundo (tinta) | `#06080C`, camadas `#0C1118` / `#131A24` |
| Texto / secundário | `#EEF2F6` / `#7C8A9C` |
| Gradiente SEEDS | `#7BC043` → `#1AA39A` → `#1F7FD0` |
| Rede | `#E5484D` (vermelho, convenção Partitura) |
| Fotovoltaica | `#F5A524` (âmbar) |
| Bateria | `#8B5CF6` (violeta) |
| Eólica | `#38A3E8` |
| H₂ / PEMFC | `#14B8A6` |
| Térmica | `#EA6A2A` |
| Tarifa / custo | `#22D3EE` (ciano) / `#C8794A` (cobre) |
| Placa institucional | `#FFFFFF` (coerente com o fundo opaco da marca UFPB) |

As cores de recurso seguem as convenções da Partitura SEEDS, para que gráficos e interfaces reais conversem com o design do filme.

## Tipografia
- **Unbounded** (títulos): geométrica e larga, ecoa a palavra-marca SEEDS. Entra caractere por caractere, subindo de uma máscara com leve desfoque e mola.
- **Inter** (texto e interfaces): legível em tela grande; usada no título do projeto, nos nomes e nas etiquetas.
- **JetBrains Mono** (metadados, rótulos técnicos, legendas de procedência e terminais ilustrativos).

## Linguagem de movimento
- **Molas** (spring) para entradas e **expo-out** para revelações. Nada linear, salvo deriva de fundo.
- **Cortina (wipe)** para blocos de texto, **odômetro** para números de destaque (10,0) e **traço** (stroke-dashoffset) para ligações e diagramas.
- **Continuidade espacial** entre capítulos: a capa se dissolve num traço que abre a janela; as abas da janela se tornam os módulos do EMS; as ligações convergem no emblema SEEDS.
- **Interfaces navegáveis**: cursor com clique, indicador de aba com mola, cor da barra lateral interpolada entre bancadas, varredura de luz na troca e rolagem suave do conteúdo.
- **Documentos em perspectiva** (artigos, slides, TCC) com sombra profunda, nunca em tela cheia estática.

## Honestidade gráfica
- As capturas reais aparecem como **recortes com pixels originais**, com legenda de procedência.
- As curvas e barras **conceituais** levam rótulo explícito, não têm eixo numérico e nunca são atribuídas a rodadas ou artigos.
- Os resultados concretos (se usados no bloco 08) virão dos dados reais, sempre com o rótulo "simulação".

## Som
Trilha original sintetizada (Ré lídio, 100 BPM): colchão harmônico, pulso grave a partir do bloco 05 e efeitos sincronizados por `cues.json` (digitação, cliques de aba, whoosh, plucks nas ligações, ticks da janela MPC e "bloom" na revelação do SEEDS). No filme completo, cada capítulo terá uma variação de timbre, mas a mesma tonalidade, para dar coesão.
