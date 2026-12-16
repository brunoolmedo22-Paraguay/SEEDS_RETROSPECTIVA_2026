# Missão 01 — relatório de auditoria, recuperação e decisões

Escopo cumprido nesta missão: auditoria do acervo, recuperação das referências externas, direção artística, estrutura do projeto Remotion, prova de conceito (23 s), frames de controle e proposta de sequência/ritmo para o filme completo (`docs/SEQUENCIA_RITMO.md`). **O filme completo não foi renderizado**, aguardando aprovação artística.

## 1. Entregáveis

| Item | Caminho |
|---|---|
| Prova de conceito 1920×1080, 30 fps, H.264 + AAC, 23 s | `ENTREGAS/missao01/SEEDS_retrospectiva_POC_v1.mp4` |
| 11 frames de controle PNG 1920×1080 (9 versionados; 2 com material privado entregues à parte) | `ENTREGAS/missao01/frames/` |
| Fontes Remotion | `video/src/` |
| Direção artística | `docs/DIRECAO_ARTISTICA.md` |
| Sequência e ritmo do filme (≈ 178 s) | `docs/SEQUENCIA_RITMO.md` |
| Preparação de assets (recortes fiéis + manifesto SHA-256) | `FERRAMENTAS/preparar_assets.py` → `video/public/img/manifesto_assets.json` |
| Trilha original sintetizada | `FERRAMENTAS/gerar_trilha.py` → `video/public/audio/trilha_poc.wav` |
| Resultado da recuperação (status, hash, commit) | `DIRECAO/RECUPERACAO_RESULTADO.json` |

Conteúdo da prova de conceito: **01 capa institucional** → **05 Energy Multimodel** (janela única, navegação animada por cinco abas: Solar, Bateria, Eólica, Hidrogênio, Térmica, com recortes das capturas reais) → as abas se desprendem como módulos → **06 EMS hierárquico MILP–MPC** (ligação por representação energética comum, planejador → sinal de valor futuro → MPC → despacho coordenado, janela deslizante) → emblema e palavra oficiais do **SEEDS** (gancho do bloco 07).
Frames de proposta adicionais (animados, renderizáveis): **04 ENCOM** (`PropostaENCOM`), **07 TCC 10,0** (`PropostaTCC`), **08 encerramento** (`PropostaEncerramento`).

## 2. Auditoria do acervo

| Material | Situação | Uso previsto |
|---|---|---|
| Matriz de resultados ABNT v5 | lido integralmente | escopo original × ampliação, títulos publicados, atribuições |
| Relatórios semanais (RV 02 e 03 out.) | inventariados | estado da arte / modelos (bloco 03–04) |
| Artigo ENCOM v3 (rascunho) + apresentação ENCOM (13 slides) | lidos | bloco 04; slides oficiais como material visual |
| Artigo CIM UCAP + branding CIM26 | lidos | bloco 04 |
| PEMFC ModelLab v0.5.0 (captura) | verificada | bloco 04 |
| TCC completo (56 p.) e slides da defesa (49 p.) | capa e estrutura verificadas | bloco 07 (capa verdadeira) |
| 6 logotipos institucionais + logo SEEDS (completo, emblema, palavra) | recuperados e conferidos visualmente | capa, encerramento, SEEDS |
| 5 capturas das bancadas Energy Multimodel | recuperadas e conferidas | bloco 05 |
| 21 capturas SEEDS (gestor, folha, caderno, resultados, comparador, desempenho) | recuperadas e conferidas | bloco 07 |
| Instantâneas C4/C5 e dados C6 | recuperados | bloco 08 (se forem usados dados concretos) |

### Achados e cuidados (não impeditivos)

1. **CIM — colocação.** A matriz v5 (§4.4) registra "primeiro lugar como Melhor Pôster Científico dos eixos 2 e 5", mas `FATOS_VERIFICADOS.md` determina a redação conservadora **"reconhecimento entre os melhores trabalhos"**. Seguirei os FATOS. Peço confirmação caso queiram citar a colocação.
2. **ENCOM — título.** O PDF v3 é rascunho e tem título diferente ("Implementação computacional e identificação paramétrica…"). Uso o título **publicado** da matriz: "Desenvolvimento computacional e estimação de parâmetros de um modelo eletroquímico de célula a combustível PEM". O layout do rascunho não será exibido como versão publicada. O visual usa os slides oficiais da apresentação.
3. **"SEEDS2" nas capturas.** A barra superior das capturas reais do SEEDS exibe "SEEDS2 v2.0.0", e os PDFs de relatório também mostram "SEEDS2". No bloco 07 esse rótulo será mascarado por uma barra vetorial com "SEEDS", ou a interface será reconstruída. Nenhum "SEEDS2" aparecerá em tela.
4. **Térmica fora do MILP–MPC.** No SEEDS, a térmica habilitada **bloqueia** o motor MILP–MPC (M19/CVU não implementado). Na prova de conceito, a térmica se desprende como módulo, mas fica tracejada e rotulada "modelo disponível", sem ligação ao EMS.
5. **Logotipo verde.** O arquivo 02 exibe "PPGIES", mas o LEIA.txt pede para não escrever a sigla sem confirmação. O logotipo é usado sem texto associado.
6. **Contraste dos logos.** CEAR, LACA e UNILA são escuros e somem sobre fundo escuro. A UFPB tem fundo branco opaco. Solução: placa **branca** de largura consistente, com as marcas intactas (sem recolorir).
7. **Resolução dos logos.** LACA (221×63 px) e o logotipo verde (311×107 px) são pequenos. No encerramento "em tamanho expressivo" eles ficam perto do limite nativo. Se houver versões vetoriais ou maiores verificáveis, convém enviá-las.
8. **Versão das bancadas.** As capturas vêm de `EnergyMultimodelv1.5@507a4bd` (`docs/estabilizacao`), que pode ser posterior à Energy Multimodel original. Elas são coerentes com a aplicação verdadeira. A legenda em tela diz apenas "Capturas reais das bancadas · Energy Multimodel".
9. **Contribuição de Marília.** O EMS anterior e as metaheurísticas são de Marília Luiza Berti Peruzzo. No bloco 06 do filme completo haverá uma distinção explícita: "integração anterior do EMS (Marília) → MILP–MPC próprio (Bruno)".

## 3. Recuperação das referências

- `python FERRAMENTAS/recuperar_referencias.py`: **20/43** recuperados por `raw.githubusercontent.com` (logos e dados de `SEEDS2_C6_VIDEO@cdfffa4`, capturas de `EnergyMultimodelv1.5@507a4bd`).
- Os outros 23 (repositório **privado** `SEEDS_Energy_multimodel`, ref `main`) deram 404 sem autenticação. Foram recuperados pelo acesso GitHub do ambiente, com clone esparso **somente leitura**. Commit efetivamente usado: **`ce5cc33240901550895cd8448c0e0e4861ea823e`**, registrado por arquivo em `DIRECAO/RECUPERACAO_RESULTADO.json`. Total **43/43**.
- Nenhum repositório de origem foi modificado.

## 4. Repositório público — o que NÃO é versionado

A API do GitHub informa que `SEEDS_RETROSPECTIVA_2026` é **público**, enquanto o README do pacote pressupõe um repositório privado e afirma que o acervo "não [é] para exposição integral ou publicação externa". Por precaução, o `.gitignore` exclui:

- `ACERVO/**/*.pdf` (TCC, slides da defesa, artigos, matriz, relatórios), as capturas do repositório privado (`ACERVO/07_SEEDS_E_TCC/**`), as instantâneas `*.seeds2snapshot.zip`, `ACERVO/04_MODELOS_E_ARTIGOS/*.png` e o ZIP do pacote;
- `video/public/privado/`: derivados de fontes privadas usados pelos frames de proposta (capa do TCC, slides ENCOM).

São versionados os logotipos e as capturas da Energy Multimodel, que já são públicos na origem, os dados C6 (públicos em `SEEDS2_C6_VIDEO`), o código, a documentação e os entregáveis renderizados que não contêm material do acervo. Os frames `09_proposta_encom` e `10_proposta_tcc_nota` (capa do TCC e slides ENCOM) **não** foram versionados: foram entregues diretamente ao responsável e podem ser regenerados com `npm run frames` quando o acervo estiver presente. **Recomendação:** tornar o repositório privado antes da produção do bloco 07, que mostrará capturas do SEEDS e a capa do TCC.

## 5. Decisões técnicas

- **Remotion 4.0.540**, a mesma versão do projeto anterior, com React 19, TypeScript e animação 100 % determinística por frame (sem `Math.random` e sem CSS animations).
- `video/src/cues.json` é a **fonte única** das marcações: a animação e a trilha leem o mesmo arquivo. Mudar o tempo de uma aba atualiza o som.
- As capturas reais são **recortadas em cartões** (pixels originais, coordenadas registradas no manifesto) e montadas numa janela vetorial. Assim, capturas de 1440 px e de tablet (820 px) convivem na mesma janela sem ampliação borrada. Nenhum dado é desenhado por cima.
- **Gráficos conceituais** (barras de despacho no bloco 06) vêm de funções analíticas simples, sem escala nem unidade, e trazem o rótulo permanente "Representação conceitual · sem escala · não são resultados de rodada".
- **Fontes locais** (woff2, OFL): Unbounded, Inter e JetBrains Mono. O render não depende de rede.
- **Trilha original sintetizada** por código (numpy, semente fixa), sem amostras de terceiros: autoria própria, sem licença externa. É um esboço de direção sonora e não substitui a mixagem final.
- **Branch.** O README do pacote sugere `claude/retrospectiva-2026`, mas a sessão exige `claude/keen-euler-a2os5a`. O trabalho está nesta branch. Renomeio se desejarem.

## 6. Lacunas e pedidos

1. Confirmar a redação do CIM (item 2.1).
2. Versões maiores ou vetoriais dos logos LACA e do logotipo verde, se existirem.
3. Decidir se o repositório passa a privado antes do bloco 07.
4. Narração: o vídeo foi pensado **sem locução** (texto em tela curto + trilha). Avisem se houver intenção de narrar.
