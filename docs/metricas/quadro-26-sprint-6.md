# Quadro 26: atualização proposta na Sprint 6

As colunas de acompanhamento (Status, Evidência, Reparos e Ciclos) do Quadro 26 foram atualizadas na **Visão v2.10** (29/11/2026), pelo mesmo PR na branch `docs` que registra as métricas da Sprint 6 (issue #86). A versão passa a valer quando o PO aprova e mescla o PR. Se o PO fechar a Visão final como v3.0 (#91), este conteúdo entra nela. O Quadro 26 da [Visão](../visao-produto-projeto.md) é a fonte; esta página resume o que mudou.

Evidência dos casos automatizados: [execução 46308234411](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46308234411) da CI na `main` (commit `14a8536`, PR #97): 299 testes no backend e 95 no frontend, todos aprovados, e o job `demo` aprovado. Evidência dos casos de sistema: [ciclo final](sprint-6.md#roteiro-de-sistema-ciclo-final), com capturas de tela, sobre o mesmo commit.

## O que mudou em relação à v2.9

| Caso | v2.9 (Sprint 5) | v2.10 (Sprint 6) | Reparos | Ciclos |
| :-- | :-- | :-- | :--: | :--: |
| TS-01 | Aprovado; o teste percorre o contrato OpenAPI, e não `app.routes` | **Aprovado**, sem observação: o teste percorre `app.routes` e tem teste de controle | PR #33, #39 e **#92** | 3 → 4 |
| TSI-01 | Aprovado (ciclo 1) | **Aprovado no ciclo final** | PR #71 | 5 → 6 |
| TSI-02 | Aprovado (ciclo 1) | **Aprovado no ciclo final** | — | 5 → 6 |
| TSI-03 | Aprovado (ciclo 1) | **Aprovado no ciclo final** | PR #75 e #77 | 5 → 6 |
| TSI-04 | Aprovado (ciclo 1) | **Aprovado no ciclo final** | — | 5 → 6 |
| TSI-05 | Aprovado (ciclo 1, antecipado) | **Aprovado no ciclo final** | — | 3 → 4 |

Nos demais 18 casos automatizados, só a evidência mudou, para a execução da CI na `main` depois do PR #97. A seção 6.1, item 5, passa a descrever o ciclo final.

## Resultado por caso

| Status | Casos | Quantidade |
| :-- | :-- | :--: |
| Aprovado | TU-01 a TU-07, TI-01 a TI-07, TS-01 a TS-05, TSI-01 a TSI-05 | **24 de 24** |

## Fora desta versão da Visão

| Onde | Situação |
| :-- | :-- |
| Quadro 8, coluna "% concl." | Não alterada. Quem registra é o PO. A Sprint 5 ainda aparece com 0%; o valor sugerido pelo QA é **90%** (15 de 16, ou 93,8%, arredondado para baixo ao múltiplo de 10%, como na v2.6). A Sprint 6 deve ser registrada na revisão de 09/12. |
| Base citada na issue #86 | A issue cita a Visão v3.0 e o planejamento da Sprint 6, que ainda não existem na `docs`. |
| PDF da Visão | Os PDFs ABNT das v2.8 a v2.10 ainda não foram gerados (#89). |
