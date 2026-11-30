# Conferência dos PRs da Sprint 6

Tarefa da issue #86: conferir cada PR da sprint contra o resultado esperado do Quadro 26 da Visão e os critérios de aceite da issue. Registro final em 30/11/2026, com os 14 PRs da sprint mesclados (#92 a #100 e #102 a #106). A `main` está no commit `c4428b0` (PR #105), igual à `developer`. Evidência dos casos automatizados: [execução 46483831095](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46483831095) da CI na `main`. A primeira parte desta página (PRs #92 a #97) foi escrita em 29/11 sobre o commit `14a8536`.

## Resumo

| Issue | PR | Casos | Existem e rodam na CI? | Revisão | Lacuna |
| :--: | :--: | :-- | :--: | :-- | :-- |
| #83 | #92 (mesclado) | TS-01 | Sim | Aprovado pelo QA antes do merge | Nenhuma. |
| #82 | #93 (mesclado) | TSI-01, TSI-03 (pré-condição) | Sim (job `demo`) | Aprovado pelo PO antes do merge | Nenhuma. Confirmado pelo ciclo final. |
| #84 | #94 (mesclado) | TSI-01 (navegação) | Sim (vitest) | Aprovado pelo PO antes do merge | Nenhuma. |
| — | #95 (mesclado) | TSI-01 a TSI-05 (interface); teste de `GET /api/checkins/hoje`; TS-03 | Sim (pytest e vitest) | Aprovado pelo QA antes do merge | Sem issue própria. |
| — | #96 (mesclado, `docs`) | — | n/a | Aprovado pelo QA antes do merge | Nenhuma. Arquitetura v2.6. |
| — | #97 (mesclado, `main`) | Todos os automatizados | Sim | Aprovado pelo QA antes do merge | Leva à `main` dois commits enviados direto na `developer` (ver abaixo). |
| #86 | #98 (mesclado, `docs`) | Todos (evidências) | n/a (`mkdocs build --strict`) | Aprovado pelo PO antes do merge | Nenhuma. Métricas, ciclo final e Visão v2.10. |
| #87 | #99 (mesclado, `docs`) | — | n/a | Aprovado pelo PO antes do merge | Nenhuma. Arquitetura v2.7. |
| #91 | #100 (mesclado, `docs`) | — | n/a (`mkdocs build --strict`) | Mesclado pelo PO | Nenhuma. Visão v3.0 e planejamento da Sprint 6. |
| #101 | #102 (mesclado, `main`) | TSI-03 (R09, R12) | Sim (vitest) | Mesclado pelo PO | Nenhuma. Levado à `developer` pelo PR #103. |
| — | #103 (mesclado, `developer`) | — | Sim | Aprovado pelo QA antes do merge | Nenhuma. Leva à `developer` o PR #102. |
| #88 | #104 (mesclado, `developer`) | — | Sim | Aprovado pelo QA antes do merge | Nenhuma. |
| — | #105 (mesclado, `main`) | Todos os automatizados; TSI-01 a TSI-05 | Sim | Mesclado pelo QA | Nenhuma. Leva o README final à `main`; roteiro repetido no commit `c4428b0`. |
| #86 | #106 (mesclado, `docs`) | Todos (evidências) | n/a (`mkdocs build --strict`) | Mesclado pelo QA | Nenhuma. Métricas finais e execução 2 do ciclo final. |


## #83, PR #92: TS-01 percorre `app.routes`

| Critério da issue | Teste | Resultado |
| :-- | :-- | :--: |
| TS-01 aprovado na CI, com as rotas lidas de `app.routes` | `test_ts01_protected_routes_require_authentication` e `test_ts01_protected_routes_reject_malformed_token`, parametrizados pela função `_api_routes`, que percorre `app.routes` (inclusive routers incluídos) e só considera `APIRoute` | Atendido |
| Uma rota sem proteção, mesmo fora do OpenAPI, faz a verificação falhar | `test_ts01_control_unprotected_hidden_route_fails_verification`: cria uma rota com `include_in_schema=False` sem autenticação e confirma que ela aparece na lista verificada e que não está no OpenAPI | Atendido |
| PR revisado e aprovado antes do merge | Aprovado pelo QA | Atendido |

Também: `test_ts01_public_list_matches_existing_routes` impede que a lista de rotas públicas fique com rota que não existe mais. A observação do Quadro 26 desde a Sprint 4 ("o teste percorre o contrato OpenAPI, e não `app.routes`") deixa de valer.

## #82, PR #93: catálogo no ambiente de demonstração (DEF-08)

| Critério da issue | Verificação | Resultado |
| :-- | :-- | :--: |
| Seguindo o README à risca, em banco novo, um check-in com P1 = 2 mostra um material de HUMOR com o motivo | Ciclo final do roteiro (TSI-01): ambiente montado só pelo README da `main`, `seed_materiais` carregou 7 materiais, e o check-in com P1 = Ruim mostrou "Depressão – Saúde de A a Z" com o motivo da R-D2 | Atendido |
| Job `demo` verde, com a verificação do catálogo | Passo "Verifica o catálogo pela API (pré-condição do TSI-01, DEF-08)" na execução 46308234411: check-in com P1 = 2 devolve `tags == ["humor"]` e 1 recomendação da R-D2 com motivo | Atendido |
| PR revisado e aprovado antes do merge | Aprovado pelo PO | Atendido |

## #84, PR #94: ajustes da conferência da Sprint 5

| Critério da issue | Verificação | Resultado |
| :-- | :-- | :--: |
| Testes de clique passando; ESLint, Prettier, vitest e build verdes | `CheckinNavigation.test.tsx` com cliques nos botões da página inicial e do histórico; job `frontend` aprovado | Atendido |
| Nenhuma navegação para `/DailyCheckin` | Na `main`, as navegações usam `/dailycheckin`; o nome `DailyCheckin` só aparece como componente | Atendido |
| Arquivos de mocks sem uso removidos | `frontend/src/mocks/` não existe mais na `main` | Atendido |
| PR revisado e aprovado antes do merge | Aprovado pelo PO | Atendido |

## PR #95: navegação interativa e check-in em duas etapas

Sem issue própria. Reformula a navegação, a página inicial, o check-in (duas etapas: P1 a P4 opcionais com "Prefiro não responder", depois a P5 obrigatória) e a avaliação (16 perguntas em uma página, com barra de progresso e lista do que falta), seguindo os vocabulários do check-in e da avaliação.

| Verificação | Resultado |
| :-- | :-- |
| Comportamento do Quadro 15 mantido (P1 a P4 opcionais, P5 obrigatória, P5 = Sim leva à Tela de Ajuda) | Atendido: `DailyCheckin.test.tsx` (116 linhas novas) e TSI-01, TSI-02 e TSI-05 no ciclo final |
| R08 e R09 mantidos (16 respostas obrigatórias, envio bloqueado com o que falta, resultado com aviso) | Atendido: `AvaliacaoPage.test.tsx` e TSI-03 no ciclo final |
| R11 (botão "Preciso de ajuda agora" em todas as telas) | Atendido: TSI-04 e TSI-03 no ciclo final |
| Testes automatizados | 299 de 299 no backend e 95 de 95 no frontend na CI da `main` |

## PR #96: Arquitetura v2.6

Registra o 204 de `GET /api/checkins/hoje` na Arquitetura (Quadro 6 e Figura 3). Não muda casos do roteiro. Aprovado pelo QA antes do merge.

## PR #97: `developer` → `main`

Leva à `main` os PRs #92 a #95 e mais dois commits da `developer`: `f80b41c` (testes dos estados do cartão "Check-in de hoje" na página inicial) e `96208da` (remoção de seletores duplicados do `styles.css`).

**Observação de processo:** esses dois commits foram enviados direto na `developer`, sem PR próprio, depois do merge do #95. Eles só passaram por revisão dentro do #97, que foi aprovado. O conteúdo é pequeno (um arquivo de teste e CSS) e a CI passou, mas a Definição de Pronto pede PR revisado para cada mudança.

## #86, #87 e #91: PRs #98, #99 e #100 na `docs`

O #98 publica os registros de QA da Sprint 6 (métricas, ciclo final, evidências e Visão v2.10) e acrescenta o job `mkdocs build --strict` em PR para a `docs`, ação do DEF-09. O #99 publica a Arquitetura v2.7, conferida com a `main`. O #100 publica a Visão v3.0, a revisão da Sprint 5 e o planejamento da Sprint 6; foi o primeiro PR de outro autor verificado pelo novo job, que passou nas duas execuções. Nenhum dos três muda casos do roteiro.

## #101, PR #102: rótulos dos níveis N0 e N2 (DEF-11)

Defeito encontrado na revisão posterior do PR #76 (#85). O resultado (R09) e o histórico (R12) mostravam "Orientação de autocuidado" para N0 e "Atenção prioritária" para N2, e a Visão v3.0 (seção 1.1) e o Vocabulário da avaliação (Quadro 10, D4) definem "Autocuidado" e "Procurar atendimento nos próximos dias". Ver [DEF-11](defeitos.md#def-11).

| Critério da issue | Verificação | Resultado |
| :-- | :-- | :--: |
| O resultado e o histórico mostram os quatro rótulos do Quadro 10, com teste | `nivelLabels` corrigido; novo teste em `ResultadoAvaliacaoPage.test.tsx` confere os quatro rótulos, e `HistoryPage.test.tsx` espera o novo rótulo de N2. Na interface, o [`def11-rotulos.mjs`](evidencias/sprint-6/def11-rotulos.mjs) confirmou N0 e N2 no histórico e no resultado | Atendido |
| ESLint e testes do frontend verdes na CI | Job `frontend` aprovado na execução 46459596510 (99 de 99), e de novo na 46483831095 (`c4428b0`) | Atendido |
| TSI-03 repetido depois da correção | Execuções 2 e 3 do ciclo final, sobre `0b84248` e `c4428b0`: aprovado | Atendido |

## #88, PRs #103 e #104: README final

O #104 traz o README final e foi mesclado na `developer`, com aprovação do QA; o #103 sincroniza a `developer` com a `main` depois do #102. O PR #105 leva o README final à `main` (`c4428b0`), e a execução 3 do ciclo final montou o ambiente seguindo esse README: o catálogo e os usuários fictícios foram carregados, e os 5 casos de sistema foram aprovados.
