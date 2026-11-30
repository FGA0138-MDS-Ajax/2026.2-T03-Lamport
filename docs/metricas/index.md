# Métricas e qualidade

Registro do acompanhamento de qualidade feito pelo QA (issues #10, #62 e #86), com as métricas M1 a M5 do GQM (Visão, seção 5, Quadro 23) de cada sprint, o status dos casos do roteiro de testes (Quadro 26) e os defeitos encontrados.

**Última atualização:** 29/11/2026, às 18h (Sprint 6, dia 4 de 14), `main` no commit `14a8536` (PR #97). Os valores das Sprints 2 a 5 são os finais da revisão de cada sprint; os da Sprint 6 são parciais até a revisão de 09/12.

!!! tip "Situação para a entrega"
    **24 de 24 casos do roteiro aprovados** no commit `14a8536` da `main`: os 19 automatizados na [CI](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46308234411) e os 5 de sistema no [ciclo final](sprint-6.md#roteiro-de-sistema-ciclo-final), com o ambiente montado só pelo README. M1, M2 e M3 em 100%, nenhum defeito aberto. Cobertura de código de 97% no backend e 92,7% no frontend, e 22 de 22 casos de rastreabilidade respostas → regra → categoria ([Evidências de testes](evidencias-testes.md)). Decisões de replanejamento em [Registro de replanejamentos](replanejamentos.md).

## Painel das sprints

| Métrica | Esperado | Sprint 2 | Sprint 3 | Sprint 4 | Sprint 5 | Sprint 6 (parcial, 29/11) |
| :-- | :--: | :--: | :--: | :--: | :--: | :--: |
| **M1.** Cobertura das tabelas de regras por testes | 100% | n/a | 0% | **75%** (12/16) | **100%** (16/16) | **100%** (16/16) |
| **M2.** Aprovação dos testes automatizados | 100% na `main` | 100% (35/35) | 100% (35/35) | 100% (210/210 backend; 47/47 frontend) | 100% (298/298 backend; 85/85 frontend) | 100% (299/299 backend; 95/95 frontend) |
| **M3.** Testes de segurança aprovados | 100% | n/a | n/a | **80%** (4/5) | **100%** (5/5) | **100%** (5/5) |
| **M4.** Conclusão da sprint | ≥ 80% | **100%** (3/3) | **29%** (2/7) | **100%** (14/14) pelas issues; **85,7%** (12/14) pelos critérios | **93,8%** (15/16) | 40% (4/10) no dia 4 de 14; valor final em 09/12 |
| **M5.** Defeitos abertos | 0 críticos | 0 | 0 | 0 críticos; 3 abertos, #45 a #47 (1 alto, 2 médios), e 2 corrigidos | 0 críticos; 0 issues `bug` abertas; 5 defeitos novos (2 altos, 2 médios, 1 baixo), 1 aberto (médio); #45 a #47 corrigidos | **0** abertos; 0 novos; DEF-08 corrigido (PR #93) |

M1 e M3 de Sprints 2 e 3 não se aplicam porque o módulo de regras e o roteiro de testes só passam a existir na Sprint 4.

## Leitura rápida

- **Sprint 6: ciclo final aprovado na `main`.** TSI-01 a TSI-05 aprovados em 29/11 sobre o commit `14a8536`, no ambiente montado só pelos passos do README, o que confirma a correção do [DEF-08](defeitos.md#def-08). Os 19 automatizados passam na CI do mesmo commit. O TS-01 passa a percorrer `app.routes` (PR #92).
- **Evolução de M1 e M3:** 0% → 75% → 100% → 100%, e 80% → 100% → 100%. A ordem definida no replanejamento da Sprint 3 (regras antes das telas) levou a M1 a 100% na Sprint 5, e ela se manteve.
- **M4:** depois da queda para 29% na Sprint 3, a conclusão ficou acima de 80% nas Sprints 4 e 5. Na Sprint 6, as seis issues abertas são de documentação, processo e entrega.
- **Nenhum defeito aberto.** Os 10 defeitos registrados desde a Sprint 4 estão corrigidos, nenhum foi crítico e o ciclo final não encontrou defeitos novos.
- **Revisão de PRs:** os seis PRs da Sprint 6 tiveram aprovação antes do merge, contra 6 de 13 na Sprint 5. Fica uma observação de processo na [conferência](conferencia-prs-sprint-6.md).

## Páginas

| Página | Conteúdo |
| :-- | :-- |
| [Metodologia](metodologia.md) | Definição de cada métrica, fontes, status dos casos e limitações da coleta. |
| [Sprint 2](sprint-2.md) | Métricas e itens da Sprint 2 (registro retroativo). |
| [Sprint 3](sprint-3.md) | Métricas e itens da Sprint 3 (registro retroativo). |
| [Sprint 4](sprint-4.md) | Métricas, status dos 15 casos do roteiro, conclusão e CI da Sprint 4. |
| [Sprint 5](sprint-5.md) | Métricas, casos do roteiro, ciclo 1 do roteiro de sistema (TSI-01 a TSI-04) com capturas, conclusão e CI da Sprint 5. |
| [Sprint 6](sprint-6.md) | Métricas (parciais), ciclo final do roteiro de sistema (TSI-01 a TSI-05) com capturas, conclusão e CI da Sprint 6. |
| [Registro de replanejamentos](replanejamentos.md) | Linha do tempo: medição → critério da seção 2.6 → decisão → versão do documento → efeito na sprint seguinte; decisões do PO. |
| [Evidências de testes](evidencias-testes.md) | Execução na `main` com cobertura, rastreabilidade respostas → regra → categoria (22 casos fictícios) e o fluxo de situação crítica nos três níveis. |
| [Matriz regra × teste](matriz-regras-testes.md) | M1: cada linha de R-D, R-A e R-S e o teste que a cobre. |
| [Conferência dos PRs da Sprint 4](conferencia-prs-sprint-4.md) | Issues #5, #6, #17, #18, #19 e #22: casos existentes, rodando na CI e lacunas. |
| [Conferência dos PRs da Sprint 5](conferencia-prs-sprint-5.md) | PRs #65 a #78 contra o Quadro 26 e os critérios de aceite; issues sem PR. |
| [Conferência dos PRs da Sprint 6](conferencia-prs-sprint-6.md) | PRs #92 a #97 contra o Quadro 26 e os critérios de aceite das issues #82 a #84. |
| [Defeitos](defeitos.md) | DEF-01 a DEF-10, com severidade, situação e issue de cada um. |
| [Quadro 26 da Sprint 4](quadro-26-sprint-4.md) | Atualização do roteiro de testes aplicada na Visão v2.4 e corrigida na v2.5. |
| [Quadro 26 da Sprint 5](quadro-26-sprint-5.md) | Atualização do roteiro de testes proposta na Visão v2.9. |
| [Quadro 26 da Sprint 6](quadro-26-sprint-6.md) | Ciclo final e TS-01, propostos na Visão v2.10. |
| [dados/metricas.csv](dados/metricas.csv) | Todos os valores em formato tabular. |

## Como manter

1. Ao fim de cada sprint, repetir a coleta conforme a [metodologia](metodologia.md) e criar a página `sprint-N.md`.
2. Atualizar a matriz regra × teste sempre que `backend/app/rules/` ou os testes de regras mudarem, e rodar de novo o [script de rastreabilidade](evidencias/rastreabilidade/gerar_rastreabilidade.py).
3. Registrar cada defeito como issue `bug` com severidade e atualizar [Defeitos](defeitos.md) com o número da issue.
4. Na revisão da sprint, aplicar o Quadro 26 atualizado em nova versão da Visão (PR na branch `docs`).
5. Se a `main` mudar depois do ciclo final, repetir o roteiro de sistema com [`roteiro-tsi.mjs`](evidencias/sprint-6/roteiro-tsi.mjs).
