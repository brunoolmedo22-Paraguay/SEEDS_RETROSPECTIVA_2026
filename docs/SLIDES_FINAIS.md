# Missão 02 — slides finais (sistema híbrido aprovado)

Decisão do responsável após a R02: **A "Luz" para títulos grandes**, **C "Widgets" para muito conteúdo e aplicativos**, **B "Editorial" para imagem + texto**. Cada momento crítico do filme tem agora um still final (Full HD, último frame de uma composição de 120 frames com entrada animada). Esses stills servem de chave visual para a etapa de animação.

Frames: `ENTREGAS/missao02_slides_finais/frames/F01…F17.png` · folha de contato: `ENTREGAS/missao02_slides_finais/contato_slides_finais.png` · código: `video/src/final/`.

## Mapa de papéis (A · B · C)

| # | Composição | Bloco | Papel | Conteúdo |
|---|---|---|---|---|
| F01 | `F01-Capa` | 01 Capa | **A** | título do vídeo, título completo do projeto, nome, Time de Modelagem, CNPq — Processo nº 460014/2025-0, seis logotipos |
| F02 | `F02-Objetivos` | 02 Objetivos | **C** | escopo original (FV não despachável; bateria e PEMFC despacháveis; MATLAB/Simulink previsto) **+** ampliação (EMS hierárquico MILP–MPC) e cinco ampliações |
| F03 | `F03-Fundamentacao` | 03 Fundamentação | **B** | colunas por tecnologia com densidade qualitativa; lacunas PEMFC (reprodução do modelo de referência, rastreabilidade paramétrica) |
| F04 | `F04-Computacional` | 04a MATLAB → Python | **C** | Simulink estilizado → editor com código ilustrativo digitado → curvas típicas FV, bateria, eólica, PEMFC |
| F05 | `F05-ENCOM` | 04b ENCOM | **B** | identidade ENCOM, crédito da apresentação oral a Jorge Javier Gimenez Ledesma, título publicado, três etapas, **slides oficiais** (título e curvas de polarização), "2º melhor artigo" |
| F06 | `F06-CIM` | 04c CIM | **B** | branding CIM26, artigo real, gráficos com os números do resumo publicado, "Reconhecimento entre os melhores trabalhos" |
| F07 | `F07-ModelLab` | 04d ModelLab | **C** | tela inicial v0.5.0 reconstruída (dois motores) + fluxo curvas → calibração → modelo; validação experimental como perspectiva |
| F08 | `F08-EnergyMultimodel` | 05 Energy Multimodel | **C** | janela única com bancadas na barra lateral (Solar ativa) |
| F09 | `F09-MILP-MPC` | 06 MILP–MPC | **C** | recursos → núcleo EMS → planejamento, valor futuro, MPC, despacho; objetivos; térmica não conectada; atribuição Marília → contribuição própria |
| F10 | `F10-SEEDS` | 07 SEEDS (abertura) | **A** | emblema + palavra SEEDS, *Smart Energy Ecosystem for Decision Support*, fluxo do produto |
| F11 | `F11-SEEDS-Configuracao` | 07 SEEDS | **C** | folha de ensaio (4 etapas), planta em barramento equivalente C4, catálogo de recursos, cenário |
| F12 | `F12-SEEDS-Partitura` | 07 SEEDS | **C** | Partitura com o despacho **gravado** da rodada C4 (96 × 15 min) e inspetor do intervalo 18:00–18:15 |
| F13 | `F13-SEEDS-Analise` | 07 SEEDS | **C** | comparador C4 × C3, custo acumulado C4, resumo computacional, relatórios PDF |
| F14 | `F14-TCC` | 07 SEEDS (final) | **B** | capa real, título, 10,0 em cor sólida (vírgula na mesma cor), Engenharia de Energia · UNILA |
| F15 | `F15-Resultados` | 08 Resultados | **C** | C1–C3 como configurações; C4 e C5 com despacho gravado; C6 com entrada real e números oficiais |
| F16 | `F16-Perspectivas` | 08 Síntese | **B** | cinco entregas + quatro perspectivas (contorno tracejado = futuro) |
| F17 | `F17-Encerramento` | 08 Encerramento | **A** | "Obrigado por assistir!", nome, Time de Modelagem — Projeto BOAT_H₂, CNPq em destaque, logotipos grandes, 2026 discreto |

Os acentos das três direções são todos azuis (A #1872D6, B #1F5FA8, C #0E4C92). A alternância de fundo (A luz difusa, B papel, C cinza agrupado) marca a mudança de papel sem quebrar a unidade. Os cabeçalhos de capítulo seguem a numeração 01–07 do índice.

## Origem de cada número e de cada curva

| Slide | Elemento | Fonte |
|---|---|---|
| F02 | escopo e ampliações | matriz de resultados ABNT v5; `DIRECAO/STORYBOARD_APROVADO.md`, `FATOS_VERIFICADOS.md` |
| F03, F04 | curvas | **qualitativas** (`final/Glyphs.tsx`), rotuladas "sem escala"; sem contagem de publicações |
| F04 | código | ilustrativo, não é código científico |
| F05 | slides | `ACERVO/04_MODELOS_E_ARTIGOS/ENCOM26_BRUNO_M_O_CHAVEZ_PEMFC.pdf`, slides 1 e 8 (sem equações) → `public/img/divulgacao/encom_slide_*.png` |
| F06 | RMSE e tempo | resumo do artigo publicado no CIM 2026 |
| F07 | interface | captura `modellab_v050.png` (textos em espanhol, como no app) |
| F08 | KPIs e curvas | capturas reais das bancadas + `src/data/bancadas.json` |
| F11 | FV 58 kWp, BESS 200 kWh / 50 kW, A4 Horária Verde | descrição da microrrede na instantânea C4; pico 100 kW e SOC inicial 30 % calculados de `c4.json` |
| F12 | todas as séries e o inspetor | `src/data/c4.json` ← `FERRAMENTAS/preparar_dados_seeds.py` (instantânea C4, rodada 3c216d1b, `v2/intervalos.csv` e `v2/fronteiras.csv`); R$ 865,03 confere com a tela real |
| F13 | KPIs C4 × C3 | tela real "Comparador de Rodadas" (`ACERVO/07_SEEDS_E_TCC/comparador/01_visao_geral_1920.png`); desempenho de `desempenho/C4_1_resumo_computacional.png`; páginas 17/16 de `comparador/07_relatorios_1920.png` |
| F15 | C4, C5 | `c4.json`, `c5.json` (rodada C5 3c8c7d02) |
| F15 | C6 | `c6.json` ← entradas `ACERVO/08_RESULTADOS/C6` (demanda SIN ÷ 100) + `C6_parametros_validados.json` (580 MWp, 1.003 MWh / 200 MW, −7,64 %) |
| F09, F02 | barras de despacho | **conceituais**, rotuladas "proporções ilustrativas" / "sem escala" |

Não há saídas de despacho do C6 no acervo. Por isso o slide mostra só a demanda de entrada e os números oficiais, sem desenhar curva de importação. C1–C3 não têm instantânea: aparecem só como configurações, sem métricas.

## Auditoria visual e factual (stills finais)

- [x] Nenhum texto cortado, sobreposto ou truncado. Corrigidos na auditoria: legenda "off-grid" quebrada (F02), linha de código cortada (F04), navegação do ModelLab quebrando (F07), planta, Partitura e linha inferior transbordando a janela (F11–F13), rótulo 23:45 cortado (F12), nome redundante sob o logo (F10).
- [x] "SEEDS" sem "2" em toda interface reconstruída. As capturas originais não aparecem.
- [x] Nenhuma foto, certificado, comprovante ou equação. O slide 5 do ENCOM, que tem equações, foi evitado.
- [x] TCC e 10,0 só ao fim do bloco SEEDS (F14). Prêmio do ENCOM só em F05; F16 não repete premiações.
- [x] Simulação × operação física sinalizada em F12 ("físico não validado", "simulação offline"), F15 (rodapé) e F16 (perspectivas tracejadas).
- [x] Tarifa do C6 rotulada como sintética. "Mitigação parcial" sem alegar suavização de rampa.
- [x] Marília creditada pelo EMS com metaheurísticas (F09, F16). MILP–MPC como contribuição própria.
- [x] Apresentação oral do ENCOM creditada a Jorge Javier Gimenez Ledesma.
- [x] O acrônimo do logotipo verde não é escrito.

## Para a etapa de animação
Cada composição já tem a entrada animada (molas, revelação de gráficos por máscara, digitação do código, catálogo abrindo, cursor). A animação vai encadear esses estados e somar as transições do `docs/SEQUENCIA_RITMO.md`: abas da Energy Multimodel → módulos → núcleo EMS → emblema SEEDS → telas do app → 10,0 → casos C1–C6. Os dados nunca são alterados; só o desenho e o tempo de revelação.
