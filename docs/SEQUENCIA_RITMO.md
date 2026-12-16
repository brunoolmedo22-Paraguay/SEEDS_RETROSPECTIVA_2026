# Proposta de sequência e ritmo — filme completo (≈ 2 min 58 s)

1920×1080 · 30 fps · sem locução. Sequência de oito blocos preservada, com o SEEDS no maior tempo. Os tempos são referência para o animatic; ajustes de ±10 % por legibilidade.

| # | Bloco | Duração | Acumulado | Cenas e movimentos | Transição de saída |
|---|---|---|---|---|---|
| 01 | Capa institucional | 8 s | 0:08 | Título cinético, "2026" discreto, título completo do projeto, nome, Time de Modelagem, CNPq 460014/2025-0, órbita de recursos e placa com os 6 logos (**pronto na POC**) | Órbita colapsa num traço horizontal |
| 02 | Objetivos e ampliação | 12 s | 0:20 | Traço vira duas colunas: **Escopo original** (modelar e implementar recursos despacháveis e não despacháveis para simular gerenciamento energético; ícones FV · bateria · PEMFC; selo MATLAB/Simulink) → a coluna se expande e surge, em gradiente SEEDS, **Ampliação**: EMS hierárquico MILP–MPC para o despacho ótimo. Sem equações | Cartões viram páginas de artigo |
| 03 | Fundamentação científica | 15 s | 0:35 | Nuvem de páginas de artigos organiza-se por tecnologia (FV, baterias, eólica, PEMFC) em colunas de densidade **qualitativa** (sem números). Na coluna PEMFC aparecem lacunas pontilhadas: "configuração do modelo de referência difícil de reproduzir" e "rastreabilidade paramétrica" | Páginas se transformam em linhas de código |
| 04a | MATLAB/Simulink → Python | 9 s | 0:44 | Bloco Simulink estilizado se "compila" em código Python **ilustrativo** (digitado, sem código real); curvas FV, bateria, eólica e PEMFC desenhadas como ilustração rotulada | Curva PEMFC sobe para o artigo |
| 04b | ENCOM | 10 s | 0:54 | Lacuna → identificação paramétrica → implementação reproduzível (código, dados, interface); slides oficiais em perspectiva; destaque **"2º melhor artigo — ENCOM 2026"**; crédito de apresentação a Jorge J. Gimenez Ledesma (**frame de proposta pronto**) | Logo ENCOM gira para CIM26 |
| 04c | CIM UCAP | 8 s | 1:02 | Branding CIM26; quatro modelos FV como quatro traços convergindo a pontos experimentais (ilustrativo); "exatidão × custo computacional"; "reconhecimento entre os melhores trabalhos" | Traços se organizam em interface |
| 04d | PEMFC ModelLab | 8 s | 1:10 | Captura real v0.5.0; curvas → calibração → modelo parametrizado (dois motores); "validação experimental adicional: próxima etapa" | Interface encolhe para aba |
| 05 | Energy Multimodel | 15 s | 1:25 | Janela única com 5 abas, cursor e capturas reais; no fim, as abas se desprendem como módulos (**pronto na POC**, ampliar a cadência para 15 s) | Abas viram módulos |
| 06 | Gerenciamento MILP–MPC | 18 s | 1:43 | Módulos ligados ao núcleo por representação comum; distinção explícita "EMS anterior (Marília) → MILP–MPC próprio (Bruno)"; planejador → valor futuro → MPC → despacho coordenado; terminal ilustrativo "missão concluída" sem métricas (**base pronta na POC**) | Ligações convergem no emblema SEEDS |
| 07 | **SEEDS** | **48 s** | 2:31 | Uma interface contínua, sem cortes secos: **Gestor/catálogo** (6 s) → **adicionar e configurar recursos** da microrrede, com várias configurações (7 s) → **cenário**: demanda, clima, tarifas, horizonte, condições iniciais (7 s) → **execução MILP–MPC** com modal de progresso (5 s) → **Partitura** e análise operacional/econômica/computacional (8 s) → **comparador de rodadas** (5 s) → **relatórios e exportação** (4 s) → **TCC**: capa verdadeira, título oficial, Engenharia de Energia/UNILA, **10,0** em odômetro (6 s, **frame de proposta pronto**). Rótulo "SEEDS2" das capturas mascarado | Odômetro dissolve em seis cartões |
| 08 | Resultados, perspectivas e encerramento | 27 s | 2:58 | C1 rede → C2 +FV → C3 +bateria → C4 +FV+bateria → C5 embarcação isolada PEMFC+bateria → C6 mitigação parcial da curva de pato (simulação): uma planta que ganha nós a cada caso (9 s). Síntese de entregas: modelos · produção científica · ModelLab · MILP–MPC · SEEDS (5 s). Perspectivas: validação do ModelLab, metaheurísticas de Marília, expansão da plataforma, dados reais da embarcação (5 s). **"Obrigado por assistir!"**, nome, Time de Modelagem, BOAT_H2, **CNPq — Processo nº 460014/2025-0** grande, logos grandes, 2026 discreto (8 s, **frame de proposta pronto**) | Fade lento ao preto |

## Ritmo
- **Curva de energia:** abertura contida (01–03), aceleração nos desenvolvimentos (04, cortes a cada 8–10 s), clímax técnico no bloco 06, ápice no SEEDS (07), fechando com o 10,0 como "batida" final do bloco, e descompressão no encerramento.
- **Pulso:** 100 BPM. As trocas de aba, de etapa e de caso caem nos tempos (múltiplos de 18 frames).
- **Leitura:** nenhum texto longo fica menos de 2,5 s. Títulos curtos levam ≈ 1 s de entrada e frases de apoio ≈ 0,6 s.
- **Encerramento:** 8 s com CNPq e logos estáticos após a entrada (≥ 5 s de leitura plena).

## Próximos passos após aprovação
1. Animatic completo (blocos em baixa fidelidade, tempos e trilha finais).
2. Produção bloco a bloco, reaproveitando os componentes desta POC (`Kinetic`, `Wipe`, `Field`, `LogoPlate`, `ChapterHead`, janela de abas, núcleo EMS, `SeedsReveal`, odômetro).
3. Revisão factual (`FATOS_VERIFICADOS.md`) e visual, render MP4 final e frames de controle.
