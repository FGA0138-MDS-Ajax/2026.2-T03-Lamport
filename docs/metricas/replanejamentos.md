# Registro de replanejamentos

Esta página junta, sprint a sprint, o que foi medido, o critério de replanejamento acionado, a decisão tomada e o efeito dela na sprint seguinte. As decisões já estavam registradas no [histórico de versões](../historico-versoes.md) e nas páginas de cada sprint; aqui elas ficam em sequência para permitir verificar a evolução do projeto.

**Posição:** 30/11/2026 (fim da Sprint 6, a última do projeto).

## Critérios usados

Os critérios estão na seção 2.6 da [Visão](../visao-produto-projeto.md). Qualquer um deles aciona o replanejamento, e toda alteração gera nova versão do documento:

| Critério | Gatilho | Ação prevista |
| :--: | :-- | :-- |
| 1 | Item Must não concluído ao fim da sprint (risco R6) | O item passa à sprint seguinte; o item Should sai do escopo para abrir espaço. |
| 2 | Risco de exposição alta se concretiza (R1 a R4) | As correções passam à frente de qualquer outra tarefa. |
| 3 | Conclusão abaixo de 80% em duas sprints seguidas (métrica M4) | A capacidade planejada é reduzida. |
| 4 | Mudança de requisito pedida pelo cliente ou pelo PO após a revisão | Revisão de backlog, cronograma, riscos e Definição de Pronto. |

## Linha do tempo

| Quando | Medição que motivou | Critério | Decisão | Registro | Efeito observado depois |
| :-- | :-- | :--: | :-- | :-- | :-- |
| **Após a Sprint 2** (15/10) | Feedback da primeira apresentação: fluxo do formulário ao conteúdo não especificado | 4 | Reformulação do produto: check-in diário e avaliação PHQ-9 e GAD-7, tabela de decisão explícita (R-D, R-A, R-S), catálogo curado; remoção dos perfis Administrador e Curador, de lembretes e de IA; Sprints 3 a 6 replanejadas | Visão v2.0 | O comportamento das regras passou a ser verificável por tabela, o que permitiu a métrica M1 e a [rastreabilidade](evidencias-testes.md#2-rastreabilidade-respostas-regra-categoria). |
| **Início da Sprint 3** (18/10) | Escopo da v2.0 grande para o tamanho da equipe (22 requisitos, 13 métricas) | 4 | Redução de escopo: 14 requisitos, só os compromissos essenciais; R07 como único Should; testes de segurança concentrados em TS-01 a TS-05; GQM reduzido a M1–M5 | Visão v2.1 | Backlog e roteiro de testes estáveis daí em diante: os 24 casos atuais vêm dessa versão. |
| **Fim da Sprint 3** (29/10) | M4 = **29%** (2 de 7); M1 = 0% | 1 | Os 5 itens Must não concluídos (módulo de regras, catálogo, termos, Tela de Ajuda e botão, pendências da Sprint 2) passam à Sprint 4, **antes** do check-in; o R07 (convite para avaliação, único Should) sai do escopo, com a regra R-D7 e o teste TU-08 | Visão v2.2; [Sprint 3](sprint-3.md) | Sprint 4 fechou com M4 = 100% pelas issues (85,7% pelos critérios) e M1 subiu de 0% para 75%. O critério 3 não chegou a ser acionado. |
| **Fim da Sprint 4** (15/11) | M4 = 85,7% pelos critérios: #5 (recomendações não persistidas, TI-03) e #17 (TU-06 parcial) não concluídas; M1 = 75%; DEF-02 (seleção divergente do Quadro 20) | 1 | As recomendações do check-in (R06), com TI-03, TI-05 e o TU-06 completo, passam à Sprint 5, **antes** da avaliação. Sem item Should para retirar, a capacidade veio do histórico (R12), adiantado na Sprint 4. O PO decide que o Quadro 20 vale como está e o código se ajusta (DEF-02) | Visão v2.6; [Sprint 4](sprint-4.md); [planejamento da Sprint 5](../sprints/sprint-5.md) | Sprint 5 fechou com M4 = 93,8%, M1 = 100%, M3 = 100%; TU-06, TI-03 e TI-05 aprovados; DEF-02 corrigido (PR #66). |
| **Fim da Sprint 5** (25/11) | M4 = 93,8%; M1 = 100%; M3 = 100%; 0 defeitos críticos; 1 defeito médio aberto (DEF-08) | Nenhum | Sem replanejamento: todos os Must da sprint foram entregues e a conclusão ficou acima de 80%. Ações de processo: corrigir o DEF-08 e rever a revisão de PRs (só 6 de 13 PRs de código tiveram aprovação antes do merge) | [Sprint 5](sprint-5.md) | DEF-08 corrigido (PR #93) e confirmado na `main` no ciclo final. Na Sprint 6, a revisão posterior dos PRs da Sprint 5 (#85) encontrou o DEF-11. |
| **Fim da Sprint 6** (30/11) | M4 = 100% (10 de 10 issues); M1, M2 e M3 = 100%; 24 de 24 casos aprovados na `main` final (`c4428b0`); 1 defeito novo, médio, corrigido (DEF-11); 0 abertos | Nenhum | Sem replanejamento: é a última sprint e todos os Must estão entregues. A `main` mudou duas vezes depois do ciclo final (PRs #102 e #105), e o roteiro de sistema foi repetido a cada mudança, como o ciclo final previa | [Sprint 6](sprint-6.md) | Encerramento: Visão v3.1 e release `v1.0.0` (critérios de encerramento do [planejamento](../sprints/sprint-6.md#8-criterios-de-encerramento-do-projeto)). |

## Decisões do PO que mudaram documentos

Decisões fora dos critérios de replanejamento, mas que alteraram requisitos ou regras. Cada uma virou nova versão do documento antes de virar código.

| Data | Decisão | Origem | Registro |
| :--: | :-- | :-- | :-- |
| 29/10 | P1 a P4 do check-in passam a ser opcionais; P5 continua obrigatória | Risco de baixa adesão ([vocabulário do check-in](../vocabulario-checkin.md)) | Visão v2.2 |
| 11/11 | Limite de tentativas de login (5 falhas → bloqueio de 15 min) em R02 e TI-02; `/api/terms` e `/api/health` como rotas públicas no TS-01 | Divergências entre documento e código (issue #22) | Visão v2.3; Arquitetura v2.3 |
| 12/11 | DEF-02: o Quadro 20 (seleção de conteúdo) não muda; o código se ajusta | Revisão da Sprint 4 pelo QA (#46) | Visão v2.6 |
| 15/11 | DP-1: motivo exibido para cada tag da avaliação; regra gravada nas recomendações (R-S5) | Planejamento da Sprint 5 | Visão v2.7 |
| 15/11 | DP-2 e DP-3: materiais exibidos ao reabrir o check-in; saída de `GET /api/avaliacoes/{id}` | Planejamento da Sprint 5 | Arquitetura v2.5 |
| 25/11 | Catálogo conferido: 7 materiais aprovados | Tarefa do PO (#63) | Visão v2.8 |
| 30/11 | Sprint 5 registrada com 90% no Quadro 8; os 7 PRs mesclados sem revisão recebem revisão posterior (#85) | Revisão da Sprint 5 pelo PO (#91) | Visão v3.0 |
| 30/11 | A proteção das branches e o quadro no GitHub Projects não serão feitos; a M4 é medida pelas issues | Retrospectiva da Sprint 5 (#91) | [Planejamento da Sprint 6](../sprints/sprint-6.md#2-retrospectiva-da-sprint-5) |

## Evolução das métricas

| Métrica | Esperado | Sprint 2 | Sprint 3 | Sprint 4 | Sprint 5 | Sprint 6 |
| :-- | :--: | :--: | :--: | :--: | :--: | :--: |
| M1. Cobertura das regras por testes | 100% | n/a | 0% | 75% | **100%** | **100%** |
| M3. Testes de segurança aprovados | 100% | n/a | n/a | 80% | **100%** | **100%** |
| M4. Conclusão da sprint (critérios de aceite) | ≥ 80% | 100% | **29%** | 85,7% | 93,8% | 100% pelas issues |
| M5. Defeitos críticos abertos | 0 | 0 | 0 | 0 | 0 | 0 |

Valores e fontes no [painel](index.md) e em [metricas.csv](dados/metricas.csv).

## Leitura

- **O replanejamento da Sprint 3 funcionou.** A conclusão saiu de 29% para 85,7% e depois 93,8%. A decisão principal foi de ordem: regras antes de telas (Sprint 4) e recomendações antes da avaliação (Sprint 5). Assim, cada tela nova já encontrou as regras testadas.
- **O critério 1 foi acionado duas vezes, e o critério 3 nenhuma.** As pendências passaram sempre para a sprint seguinte, sem acumular duas sprints abaixo de 80%.
- **O item Should foi usado como folga uma vez (R07, Sprint 3).** Na Sprint 4 já não havia Should, e a folga veio de um item adiantado (R12). Para a Sprint 6 não há folga de escopo: as pendências competem com o ciclo final de testes.
- **Ponto de atenção que se repetiu até a Sprint 5:** concentração de merges no fim da sprint. Na Sprint 5, onze das quinze entregas entraram no último dia, o que apertou a conferência e o roteiro de sistema. Na Sprint 6, a ação da retrospectiva (código até 04/12) foi cumprida com folga: as correções chegaram à `main` no dia 4 de 14, e o ciclo final pôde ser repetido quando a `main` mudou.

## Limitações do registro

- As Sprints 2 e 3 foram registradas retroativamente, a partir do histórico do GitHub e da Visão v2.2. O acompanhamento das métricas começou na Sprint 4.
- As decisões ficaram registradas nas versões dos documentos e nas páginas de sprint, não em atas de reunião: a pasta de atas tem só um modelo. Na Sprint 6, cada revisão e planejamento deve gerar uma ata curta com data, participantes e decisões.
- A Visão v2.0 não está versionada no repositório (a mais antiga é a v2.1), então o detalhe das 13 métricas do GQM original não pode ser conferido aqui.
