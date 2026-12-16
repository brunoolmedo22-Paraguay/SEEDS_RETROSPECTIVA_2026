# SEEDS — Retrospectiva de desenvolvimentos 2026
Pacote de pré-produção aprovado por Bruno Manuel Olmedo Chávez, time de modelagem, projeto BOAT_H2. Produção audiovisual independente; não alterar os repositórios da plataforma nem o vídeo anterior. Leia primeiro CLAUDE.md e DIRECAO/BRIEFING.md, depois STORYBOARD_APROVADO.md, FATOS_VERIFICADOS.md e INVENTARIO.md.

## Inicialização
1. Descompactar o pacote na raiz do repositório privado de produção (não criar um subdiretório adicional).
2. Executar `python FERRAMENTAS/recuperar_referencias.py` para obter as referências públicas já localizadas. Em caso de bloqueio de rede, usar o acesso GitHub do ambiente, respeitando os commits e caminhos do manifesto. Não substituir logos por aproximações.
3. Criar branch de trabalho `claude/retrospectiva-2026`. Instalar Remotion no projeto de vídeo, aproveitar a infraestrutura anterior somente quando útil. Não copiar código-fonte científico para o vídeo.
4. Primeira entrega: prova de conceito visual curta, 3–5 frames representativos e proposta de ritmo/animatic. Não renderizar o filme inteiro antes da aprovação da direção visual. Após aprovação, produzir a versão completa, testar e renderizar MP4.

O acervo inclui documentos científicos para consulta, não para exposição integral ou publicação externa. Não exibir dados pessoais desnecessários. O documento de proposta original não foi duplicado no pacote; sua identificação e escopo estão documentados na matriz e no TCC. O número CNPq foi confirmado na apresentação da defesa.

## Estado da produção
- **Filme animado v3 (entregue para revisão):** cerca de 3 min 51 s (1920×1080, 30 fps). A v3 dá mais tempo de leitura e refaz a embarcação 3D (água, navegação e fluxo de energia), a transição MATLAB → Python em partículas e as passagens otimizador → EMS e SEEDS → TCC. A narrativa segue o caminho o quê → por quê → como, com frases-ponte entre os blocos. As cenas iniciais foram refeitas: objetivos contados em sequência, literatura, "do papel ao ambiente virtual", fusão MATLAB → Python. Também há destaques no ENCOM e no CIM (1º lugar), o ModelLab explicado e a trilha original sintetizada por código. Ver `docs/FILME.md` e `ENTREGAS/filme/`.
- **Missão 02 — slides finais (aprovados):** sistema híbrido aprovado (A títulos · C aplicativos e conteúdo denso · B imagem + texto); 17 stills finais de todos os momentos críticos, com dados reais das rodadas C4/C5 e números oficiais do C6. Ver `docs/SLIDES_FINAIS.md` e `ENTREGAS/missao02_slides_finais/`.
- **Revisão CT-001-R02 (aprovada como híbrido A/C/B):** nova direção artística clara inspirada nas apresentações Apple; três propostas (A Luz, B Editorial, C Widgets) e frames adicionais em A. Ver `docs/DIRECAO_ARTISTICA.md`, `docs/R02_AUDITORIA_VISUAL.md` e `ENTREGAS/missao01_r02/`.
- **Missão 01 (prova de conceito, direção CAMPO rejeitada):** ver `docs/MISSAO01_RELATORIO.md`, `docs/DIRECAO_ARTISTICA.md` e `docs/SEQUENCIA_RITMO.md`. Entregáveis em `ENTREGAS/missao01/`. Instruções de render em `video/README.md`.
