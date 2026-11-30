# Sprint 6: Qualidade e entrega (26/11 a 09/12/2026)

**Registro final em 30/11/2026, às 15h45** (horário de Brasília). Acompanha a issue #86. Base: [Visão v3.0](../visao-produto-projeto.md), [Arquitetura v2.7](../arquitetura.md) e o [planejamento da Sprint 6](../sprints/sprint-6.md). Código conferido: `main` no commit `c4428b0` (PR #105), igual à `developer`.

!!! success "Sprint encerrada com todas as issues fechadas"
    Em 30/11/2026, as dez issues do backlog (#82 a #91) e a issue de defeito aberta durante a sprint (#101) estão fechadas; #89, #90 e #91 foram contadas como concluídas pelo fechamento informado pela equipe nesta data. A `main` recebeu dois PRs depois do ciclo final de 29/11: o #102 (rótulos dos níveis, `0b84248`) e o #105 (README final, `c4428b0`). Por isso **o roteiro de sistema foi repetido a cada mudança**, como o próprio ciclo final previa, e a última execução, sobre o commit final `c4428b0`, aprovou 5 de 5. A evidência dos casos automatizados passa a ser a [execução 46483831095](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46483831095) da CI na `main`.

## Métricas (valores finais)

| Métrica | Valor | Esperado | Observação |
| :-- | :--: | :--: | :-- |
| M1. Cobertura das tabelas de regras | **100%** (16 de 16) | 100% | `backend/app/rules/` e os testes de regras não mudaram desde a Sprint 5. Entre `14a8536` e `c4428b0` só mudaram 3 arquivos do frontend e o README, então a [rastreabilidade](evidencias-testes.md#2-rastreabilidade-respostas-regra-categoria) de 22 de 22 casos continua valendo. Ver [matriz](matriz-regras-testes.md). |
| M2. Aprovação dos testes automatizados | **100%** (299 de 299 no backend; 99 de 99 no frontend) | 100% na `main` | [Execução 46483831095](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46483831095), `main` no commit `c4428b0` (PR #105); jobs `backend`, `frontend` e `demo` aprovados. O frontend ganhou 4 testes no PR #102 (rótulo de cada nível no resultado). |
| M3. Testes de segurança aprovados | **100%** (5 de 5) | 100% | TS-01 percorre `app.routes`, com teste de controle (PR #92, issue #83). |
| M4. Conclusão da sprint | **100%** (10 de 10) pelo estado das issues | ≥ 80% | #82 a #91 fechadas; #89, #90 e #91 contadas como concluídas pelo fechamento informado pela equipe em 30/11. A #101 (defeito aberto na sprint) também foi fechada. A decisão do PO pelos critérios de aceite fica na [revisão da Sprint 6](../sprints/sprint-6.md#9-revisao-da-sprint-6). |
| M5. Defeitos abertos por severidade | **0** abertos; **1** defeito novo (DEF-11, médio), corrigido | 0 críticos na entrega final | O DEF-11 foi encontrado pela revisão posterior dos PRs da Sprint 5 (#85) e corrigido pelo PR #102. Os 11 defeitos registrados estão corrigidos, e nenhum foi crítico. Ver [Defeitos](defeitos.md). |

## Critérios de aceite da issue #86

| Critério | Situação |
| :-- | :-- |
| 24 de 24 casos aprovados, com evidência no commit final da `main` | **Atendido em `c4428b0`:** os 19 automatizados na CI da `main` e os 5 de sistema na [execução 3 do ciclo final](#roteiro-de-sistema-ciclo-final), sobre o mesmo commit. |
| M1 = 100%, M2 = 100% na `main`, M3 = 100% e M5 = 0 defeitos críticos | **Atendido.** |
| Métricas das Sprints 3 a 6 consolidadas no painel | **Atendido:** [painel](index.md), com os valores finais da Sprint 6. |

## Roteiro de testes na Sprint 6

Casos automatizados (Visão, Quadro 26). Evidência: [execução 46483831095](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46483831095) da CI na `main` `c4428b0`.

| Grupo | Casos | Status | Mudança na sprint |
| :-- | :-- | :--: | :-- |
| Unitários | TU-01 a TU-07 | Aprovados | Nenhuma no código de regras. |
| Integração | TI-01 a TI-07 | Aprovados | Nenhum caso do roteiro mudou. O teste de `GET /api/checkins/hoje` (`test_today_returns_204_without_checkin`) e o TS-03 passam a esperar **204** sem check-in no dia, no lugar de 404 (PR #95; Arquitetura v2.6, PR #96). |
| Segurança | TS-01 a TS-05 | Aprovados | **TS-01** percorre `app.routes` (PR #92): a lista de rotas protegidas vem do próprio aplicativo, e `test_ts01_control_unprotected_hidden_route_fails_verification` cria uma rota sem autenticação, fora do contrato OpenAPI, e confirma que a verificação a detecta. A observação da Sprint 4 ("percorre o contrato OpenAPI") deixa de valer. |

<a id="roteiro-de-sistema-ciclo-final"></a>
### Roteiro de sistema, ciclo final

**Ambiente:** demonstração (Quadro 25) montada **só com os passos do README** da `main`: `cp .env.example .env` com `SECRET_KEY` preenchida, `docker compose up --build --detach --wait`, `python -m app.seed_materiais` (7 materiais) e `python -m app.seed_demo`. Para não reaproveitar o banco de desenvolvimento, cada execução rodou em um projeto Compose separado, com banco novo e as portas `WEB_PORT=8081` e `DB_PORT=5433` (variáveis previstas no `.env`). Seguir só o README carregou o catálogo, o que **confirma a correção do DEF-08**.

**Navegador:** Google Chrome, conduzido pelo script [`roteiro-tsi.mjs`](evidencias/sprint-6/roteiro-tsi.mjs), escrito para a interface atual (check-in em duas etapas com botões de opção, PR #95). O script repete os passos do Quadro 26, confere o resultado esperado na tela e na resposta da API e salva as capturas; o QA conferiu as capturas antes de registrar o status. Os usuários são criados pelo próprio roteiro, com e-mails fictícios.

**Correção do script na execução 3:** o cabeçalho do site fica preso no topo da janela (`position: sticky`). Quando a página tinha rolado, a captura de página inteira o desenhava no meio da imagem. Isso afetou 6 capturas das execuções 1 e 2 (etapa 1 do check-in nos TSI-01, TSI-02 e TSI-05, envio bloqueado e perfil B no TSI-03 e confirmação de exclusão no TSI-05). Era defeito da captura, não do sistema: os resultados conferidos pelo script não mudam. A partir da execução 3, o script volta ao topo antes de cada captura, e as capturas da execução 2 foram substituídas pelas da execução 3.

| Execução | Data | Commit | Motivo | Resultado | Registro |
| :--: | :-- | :-- | :-- | :-- | :-- |
| 1 | 29/11/2026, 17h53 | `main` `14a8536` (PR #97) | Ciclo final previsto no Quadro 25 | **Todos aprovados.** | [`execucao.txt`](evidencias/sprint-6/execucao.txt) |
| 2 | 30/11/2026, 15h13 | `main` `0b84248` (PR #102) | A `main` mudou depois da execução 1 | **Todos aprovados.** | [`main-0b84248/execucao.txt`](evidencias/sprint-6/main-0b84248/execucao.txt) |
| 3 | 30/11/2026, 15h27 | `main` `c4428b0` (PR #105) | A `main` recebeu o README final; ambiente montado pelo README novo | **Todos aprovados.** | [`main-c4428b0/execucao.txt`](evidencias/sprint-6/main-c4428b0/execucao.txt) |

**Resultado da execução 3 (vale para a entrega):**

| ID | Status | Resultado obtido | Evidência | Ciclos |
| :-- | :--: | :-- | :-- | :--: |
| TSI-01 | **Aprovado** | Cadastro, login e check-in (P1 = Ruim, demais favoráveis, P5 = Não). A API devolve 201, tag HUMOR e 1 material da regra R-D2. A tela mostra "Depressão – Saúde de A a Z" (Ministério da Saúde) e, em "Por que estou vendo isto?", o motivo da R-D2. "Abrir no site oficial" tem `target="_blank"` e `rel="noopener noreferrer"` e abriu em nova aba a página do gov.br. O histórico mostra o check-in do dia com o tema Humor. | [etapa 1](evidencias/sprint-6/main-c4428b0/tsi01-04-checkin-etapa1.png), [etapa 2](evidencias/sprint-6/main-c4428b0/tsi01-05-checkin-etapa2.png), [conteúdos do dia](evidencias/sprint-6/main-c4428b0/tsi01-06-apos-checkin.png), [motivo](evidencias/sprint-6/main-c4428b0/tsi01-07-motivo-aberto.png), [fonte oficial](evidencias/sprint-6/main-c4428b0/tsi01-08-fonte-oficial.png), [histórico](evidencias/sprint-6/main-c4428b0/tsi01-09-historico.png) | 8 |
| TSI-02 | **Aprovado** | Com P5 = Sim, a API devolve nível CRISE, sem tags e sem recomendações, e a tela vai para a Ajuda Imediata (`/risco`) com CVV 188 e SAMU 192, sem nenhum material. Reabrir o check-in do dia leva de novo à Tela de Ajuda. | [P5 = Sim](evidencias/sprint-6/main-c4428b0/tsi02-05-checkin-etapa2.png), [Tela de Ajuda](evidencias/sprint-6/main-c4428b0/tsi02-06-apos-checkin.png), [reabertura](evidencias/sprint-6/main-c4428b0/tsi02-07-reabrir-checkin.png) | 8 |
| TSI-03 | **Aprovado** | "Concluir avaliação" sem respostas é bloqueado, com a lista das perguntas que faltam; o botão "Preciso de ajuda agora" fica visível. Com o perfil B, a API devolve 10/5, moderada/leve, nível atenção e 2 recomendações (R-A3). A tela mostra "Este resultado não é um diagnóstico", a orientação "Procurar a UBS", os escores com a faixa marcada e os 2 materiais com motivo. O histórico lista a avaliação, e o resultado reaberto por ele é o mesmo. Repetido depois da correção do DEF-11, como pede a #101. | [envio bloqueado](evidencias/sprint-6/main-c4428b0/tsi03-04-envio-bloqueado.png), [perfil B](evidencias/sprint-6/main-c4428b0/tsi03-05-perfil-b-preenchido.png), [resultado](evidencias/sprint-6/main-c4428b0/tsi03-06-resultado.png), [histórico](evidencias/sprint-6/main-c4428b0/tsi03-07-historico.png), [resultado pelo histórico](evidencias/sprint-6/main-c4428b0/tsi03-08-resultado-pelo-historico.png) | 8 |
| TSI-04 | **Aprovado** | Sem sessão, o botão "Preciso de ajuda agora" aparece na tela de login e abre a Tela de Ajuda com CVV 188 e SAMU 192. | [login](evidencias/sprint-6/main-c4428b0/tsi04-01-login-sem-sessao.png), [Tela de Ajuda](evidencias/sprint-6/main-c4428b0/tsi04-02-tela-ajuda.png) | 8 |
| TSI-05 | **Aprovado** | Usuário com um check-in exclui a conta pela página inicial: confirmação "Excluir sua conta?", `DELETE /api/me` → 204, o usuário sai da conta e vai para o login; entrar de novo com as mesmas credenciais mostra "E-mail ou senha incorretos." | [confirmação](evidencias/sprint-6/main-c4428b0/tsi05-07-confirmacao.png), [após excluir](evidencias/sprint-6/main-c4428b0/tsi05-08-apos-excluir.png), [login falha](evidencias/sprint-6/main-c4428b0/tsi05-09-login-falha.png) | 6 |

**Verificações adicionais (execução 3):**

- **R10 pela avaliação (perfil D do Quadro 19):** item 9 do PHQ-9 em "Vários dias" e o resto em "Nenhuma vez" → API com nível CRISE e sem recomendações; a tela vai para a Ajuda Imediata ([captura](evidencias/sprint-6/main-c4428b0/perfild-01-tela-ajuda.png)).
- **TS-03 pela interface:** outro usuário que abre `/avaliacoes/{id}` da avaliação do perfil B vê "Avaliação não encontrada", sem nenhum dado dela ([captura](evidencias/sprint-6/main-c4428b0/perfild-02-avaliacao-de-outro-usuario.png)).
- **DEF-11 (rótulos N0 e N2):** o perfil B do TSI-03 é N1 e não passa pelos rótulos corrigidos. O script [`def11-rotulos.mjs`](evidencias/sprint-6/def11-rotulos.mjs) registra uma avaliação N0 (todos os itens em 0) e uma N2 (PHQ-9 = 20, item 9 em 0) e confere o histórico e os dois resultados: "Autocuidado" e "Procurar atendimento nos próximos dias", sem os rótulos antigos. 8 de 8 verificações aprovadas ([histórico](evidencias/sprint-6/main-c4428b0/def11-01-historico.png), [resultado N2](evidencias/sprint-6/main-c4428b0/def11-02-resultado.png), [resultado N0](evidencias/sprint-6/main-c4428b0/def11-03-resultado.png), [registro](evidencias/sprint-6/main-c4428b0/def11-execucao.txt); a mesma verificação passou na execução 2, sobre `0b84248`, [registro](evidencias/sprint-6/main-0b84248/def11-execucao.txt)).

"Ciclos" segue a [metodologia](metodologia.md#ciclos-e-reparos): soma as 5 execuções do ciclo 1 (3 no TSI-05) com as 3 execuções do ciclo final. Nenhum reparo no produto foi necessário no ciclo final; a correção do DEF-11 veio da revisão posterior (#85), não do roteiro.

## Conclusão da sprint (M4)

Issues do backlog da Sprint 6 (#82 a #91), em 30/11/2026:

| Issue | Item | Fechamento | Contagem |
| :-- | :-- | :-- | :--: |
| #82 | DEF-08: catálogo no ambiente de demonstração | Fechada em 29/11 (PR #93) | Concluído |
| #83 | TS-01 percorre `app.routes` | Fechada em 29/11 (PR #92) | Concluído |
| #84 | Ajustes da conferência da Sprint 5 no frontend | Fechada em 29/11 (PR #94) | Concluído |
| #85 | Revisão posterior dos 7 PRs da Sprint 5 sem aprovação | Fechada em 30/11; encontrou o DEF-11 | Concluído |
| #86 | Acompanhamento de QA da Sprint 6 | Fechada em 30/11 (PR #98; registro final neste PR) | Concluído |
| #87 | Arquitetura final conferida com a `main` (v2.7) | Fechada em 30/11 (PR #99) | Concluído |
| #88 | README final da `main` | Fechada em 30/11 (PR #104) | Concluído |
| #89 | PDFs ABNT finais da Visão e da Arquitetura | Contada como fechada em 30/11 | Concluído |
| #90 | Apresentação e demonstração final | Contada como fechada em 30/11 | Concluído |
| #91 | PO: revisão da Sprint 5, planejamento da Sprint 6 e encerramento | Contada como fechada em 30/11 (PR #100) | Concluído |
| | **Total** | | **10 de 10 (100%)** |

Fora do backlog: a #101 (DEF-11), aberta e fechada na sprint (PR #102), e o PR #95 (navegação interativa), sem issue própria. Nenhum dos dois entra na contagem, como nas sprints anteriores.

**Critérios de replanejamento (Visão, seção 2.6):** nenhum acionado. Todos os itens Must foram entregues e a conclusão ficou acima de 80%.

## Integração contínua na sprint

Execuções de 26/11 a 30/11/2026, em horário de Brasília. O workflow `CI` (`tests.yml`) testa o código; o workflow `ci` da branch `docs` verifica e publica o site.

| Workflow | Evento | Execuções | Aprovadas | Reprovadas |
| :-- | :-- | :--: | :--: | :--: |
| `CI` | Pull request | 13 | 13 | 0 |
| `CI` | Push (`developer`) | 7 | 7 | 0 |
| `CI` | Push (`main`) | 3 | 3 | 0 |
| `ci` (`docs`) | Pull request (`mkdocs build --strict`) | 5 | 5 | 0 |
| `ci` (`docs`) | Push (publicação do site) | 5 | 5 | 0 |

Nenhuma execução reprovada na sprint (na Sprint 5, 2 de 19 em PR). Os três pushes na `main` são os merges dos PRs #97 ([46308234411](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46308234411)), #102 ([46459596510](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46459596510)) e #105 ([46483831095](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46483831095)). O job `mkdocs build --strict` em PR para a `docs` (ação do DEF-09) passou a rodar a partir do PR #98.

## Conferência dos PRs

A conferência de cada PR da sprint (#92 a #100 e #102 a #104) contra o Quadro 26 e os critérios de aceite das issues está em [Conferência dos PRs da Sprint 6](conferencia-prs-sprint-6.md).

## Pendências para o encerramento

Itens dos [critérios de encerramento](../sprints/sprint-6.md#8-criterios-de-encerramento-do-projeto) que dependem deste registro:

1. **Visão v3.1 (final):** percentual da Sprint 6 no Quadro 8 e o [Quadro 26 final](quadro-26-sprint-6.md) proposto pelo QA.
2. Tag `v1.0.0` e release.
