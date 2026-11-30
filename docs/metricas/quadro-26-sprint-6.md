# Quadro 26: atualizações da Sprint 6

O Quadro 26 da Sprint 6 teve duas atualizações. A primeira, com o ciclo final de 29/11 sobre a `main` `14a8536`, entrou na **Visão v2.10** (PR #98) e foi mantida na v3.0 (PR #100). A segunda, abaixo, registra a repetição do roteiro em 30/11 sobre a `main` final (`c4428b0`, PR #105; antes, `0b84248`, PR #102) e é a **proposta do QA para a Visão v3.1**, a versão final que o PO publica na revisão da Sprint 6. O Quadro 26 da [Visão](../visao-produto-projeto.md) é a fonte; esta página resume o que muda.

## Proposta para a v3.1 (main final, `c4428b0`)

Evidência dos casos automatizados: [execução 46483831095](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46483831095) da CI na `main` (commit `c4428b0`, PR #105): 299 testes no backend e 99 no frontend, todos aprovados, e o job `demo` aprovado. Evidência dos casos de sistema: [execução 3 do ciclo final](sprint-6.md#roteiro-de-sistema-ciclo-final), com capturas de tela, sobre o mesmo commit.

| Caso | v3.0 | Proposto para a v3.1 | Reparos | Ciclos |
| :-- | :-- | :-- | :--: | :--: |
| TSI-01 | Aprovado no ciclo final (`14a8536`) | **Aprovado no ciclo final, repetido na `main` final** | PR #71 | 6 → 8 |
| TSI-02 | Aprovado no ciclo final (`14a8536`) | **Aprovado no ciclo final, repetido na `main` final** | — | 6 → 8 |
| TSI-03 | Aprovado no ciclo final (`14a8536`) | **Aprovado no ciclo final, repetido na `main` final**, depois da correção dos rótulos N0 e N2 (DEF-11) | PR #75, #77 e **#102** | 6 → 8 |
| TSI-04 | Aprovado no ciclo final (`14a8536`) | **Aprovado no ciclo final, repetido na `main` final** | — | 6 → 8 |
| TSI-05 | Aprovado no ciclo final (`14a8536`) | **Aprovado no ciclo final, repetido na `main` final** | — | 4 → 6 |

Nos 19 casos automatizados, só a evidência muda, para a execução 46483831095. A seção 6.1, item 5, passa a citar a repetição do roteiro na `main` final.

**Outras mudanças sugeridas para a v3.1, fora do Quadro 26:**

| Onde | Sugestão do QA |
| :-- | :-- |
| Quadro 8, coluna "% concl." da Sprint 6 | **100%** (10 de 10 issues fechadas). O PO confirma pelos critérios de aceite na [revisão da Sprint 6](../sprints/sprint-6.md#9-revisao-da-sprint-6). |
| Histórico de revisões | Citar o DEF-11 (#101, PR #102) e a repetição do roteiro sobre `0b84248` e `c4428b0`. |

## Primeira atualização, aplicada na v2.10

Evidência: [execução 46308234411](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46308234411) da CI na `main` (commit `14a8536`, PR #97) e a execução 1 do ciclo final.

| Caso | v2.9 (Sprint 5) | v2.10 (Sprint 6) | Reparos | Ciclos |
| :-- | :-- | :-- | :--: | :--: |
| TS-01 | Aprovado; o teste percorre o contrato OpenAPI, e não `app.routes` | **Aprovado**, sem observação: o teste percorre `app.routes` e tem teste de controle | PR #33, #39 e **#92** | 3 → 4 |
| TSI-01 | Aprovado (ciclo 1) | **Aprovado no ciclo final** | PR #71 | 5 → 6 |
| TSI-02 | Aprovado (ciclo 1) | **Aprovado no ciclo final** | — | 5 → 6 |
| TSI-03 | Aprovado (ciclo 1) | **Aprovado no ciclo final** | PR #75 e #77 | 5 → 6 |
| TSI-04 | Aprovado (ciclo 1) | **Aprovado no ciclo final** | — | 5 → 6 |
| TSI-05 | Aprovado (ciclo 1, antecipado) | **Aprovado no ciclo final** | — | 3 → 4 |

## Resultado por caso

| Status | Casos | Quantidade |
| :-- | :-- | :--: |
| Aprovado | TU-01 a TU-07, TI-01 a TI-07, TS-01 a TS-05, TSI-01 a TSI-05 | **24 de 24** |
