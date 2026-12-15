# Auditoria visual dos frames — revisão CT-001-R02

Frames em `ENTREGAS/missao01_r02/frames/` (1920×1080, último frame de cada composição; `npm run frames`).
Comparativos A/B/C lado a lado: `ENTREGAS/missao01_r02/comparativo_{Capa,EnergyMultimodel,TCC}.png`.
Método: inspeção de cada render em tamanho real e reduzido, duas rodadas de correção, medição de contraste (WCAG)
dos pares de cor dos tokens.

## 1. Correções feitas durante a auditoria
| Frame | Achado | Correção |
|---|---|---|
| A-Capa | Título de uma linha encostava nas bordas (≈1900 px) | Título em duas linhas (108 px); "2026" em cinza secundário |
| A-Capa, B-Capa, C-Capa | Quebra de linha em "Solar-/Bateria" | Hífens não separáveis (U+2011) no texto oficial |
| A-Capa | Logotipos pequenos na cápsula; UNILA ilegível | Caixas 262×160, preenchimento ótico 0,74; fator ótico UNILA 1,2 |
| A/B/C | UFPB com retângulo branco visível sobre fundos claros | Margens brancas recortadas + `mix-blend-mode: multiply` (desenho intacto) |
| A-TCC, B-TCC, C-TCC | Logo SEEDS oficial com fundo branco opaco; depois, halo leve | Versão transparente por desmultiplicação do branco com limiar (`SEEDS_logo_transparente.png`) |
| A-TCC, C-TCC | Vírgula de "10,0" invadia "Aprovado com nota máxima" | Espaçamento vertical aumentado; vírgula na mesma cor e peso dos algarismos |
| B-EM | Nome do aplicativo quebrava em três linhas na barra lateral; KPI "80–120" quebrava | Barra lateral 264 px; valores com `nowrap`; subtítulo encurtado |
| C-Capa | Logotipos pequenos em placas baixas; tracking apertado no título | Fileira inferior 296 px; tracking −0,028 em |
| A-MILP-MPC | Painel do horizonte ultrapassava a margem direita; texto cortado; janelas MPC desalinhadas | Painel 624 px dentro da grade; janelas MPC empilhadas em escada, alinhadas ao eixo do despacho |
| A-Producao-CIM | Valores 0,0125 µs etc. arredondados para 0,013 pela formatação padrão | Formatação com até 4 casas: valores idênticos ao resumo publicado |
| A-Producao-CIM | Cartão de vidro deixava o texto do artigo transparecer; halo nas marcas CIM26 | Cartão sólido; recorte da marca com limiar acima do degradê do fundo |
| A-Producao-ENCOM | Curva sem forma típica e sem eixos; palavra isolada no título | Forma qualitativa (ativação, ôhmica, concentração) com eixos rotulados "tensão/corrente", sem números; espaço não separável em "combustível PEM" |
| Todos | Texto terciário com contraste 2,4–2,6:1 | Tinta terciária escurecida (A `#86868B`, B `#7E848D`, C `#7E8592`) |

## 2. Contraste (WCAG 2.x, após correções)
| Par | Razão | Uso |
|---|---|---|
| A tinta / fundo | 15,6:1 | títulos e valores |
| A tinta 2 / fundo | 4,7:1 | textos secundários |
| A tinta 3 / fundo | 3,4:1 | só notas não essenciais ≥ 15 px |
| B destaque / papel | 6,1:1 | "2026", 10,0 |
| C branco / azul-marinho | 8,5:1 | 10,0, "2026" |
| Branco / magenta CIM | 4,9:1 | pílula de reconhecimento |

## 3. Checklist por critério
- **Alinhamento:** grade de 120 px em B e nas composições à esquerda de A; centragem ótica em A-Capa e
  A-Encerramento; logotipos alinhados por centro em caixas iguais.
- **Espaçamento:** ritmo vertical de 8 px; gaps de 16–24 px nas interfaces; nenhum elemento a menos de 52 px da borda.
- **Legibilidade:** menor texto essencial 15 px (rótulos de interface em janelas de 1560–1680 px); títulos 44–128 px.
- **Proporções:** nenhum logotipo distorcido (só escala uniforme); capa do TCC e página do artigo na proporção A4.
- **Qualidade dos elementos:** bancadas 100 % vetoriais (sem capturas recortadas); ícones vetoriais; documentos
  rasterizados de PDF a 160–200 ppp.
- **Harmonia:** uma família de destaque por direção; cores de recurso só onde há significado energético.

## 4. Pendências conhecidas (não bloqueiam a aprovação de direção)
1. **LACA e logotipo verde** têm resolução de origem baixa (221 e 311 px de largura). Em tamanho grande ficam no
   limite; ideal obter versões vetoriais. Não foram redesenhados.
2. **UFPB** é vertical: em placas horizontais baixas (C-Capa) fica menor que os demais. Isso é limitação da
   proporção do desenho original, não da composição.
3. **Curvas da bancada Solar** foram digitalizadas da captura real; regenerar com a bancada antes da produção.
4. **ModelLab, SEEDS (fluxo completo), Objetivos, Fundamentação, C1–C6** ainda não têm frames: dependem da
   aprovação da direção. Os componentes (`Window`, `Charts`, `Doc`, `Icons`) já os suportam.
5. **Trilha** (`FERRAMENTAS/gerar_trilha.py`, `video/src/cues.json`) pertence à prova de conceito rejeitada; será
   refeita com o animatic.
