# Sprint 6: Qualidade e entrega (26/11 a 09/12/2026)

**Posição em 29/11/2026, às 18h** (horário de Brasília) (dia 4 de 14). Acompanha a issue #86. Base: [Visão v2.9](../visao-produto-projeto.md) e [Arquitetura v2.6](../arquitetura.md).

!!! info "Entregas na `main` pelo PR #97"
    Os PRs #92 a #95 foram mesclados na `developer` e levados à `main` pelo PR #97, em 29/11/2026, às 17h44. A `main` ficou no commit `14a8536`. A evidência dos casos automatizados é a [execução 46308234411](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46308234411) da CI na `main`, e o ciclo final do roteiro de sistema foi executado sobre esse mesmo commit, como pede o Quadro 25.

!!! warning "Base documental citada na issue #86"
    A issue #86 cita como base a Visão v3.0 e o "Planejamento da Sprint 6" (`docs/sprints/sprint-6.md`). Em 29/11, nenhum dos dois existe na branch `docs`: a Visão vigente é a v2.9 e só há o planejamento da Sprint 5. Este registro usa a v2.9. O planejamento da Sprint 6 é tarefa do PO (#91).

## Métricas

| Métrica | Valor | Esperado | Observação |
| :-- | :--: | :--: | :-- |
| M1. Cobertura das tabelas de regras | **100%** (16 de 16) | 100% | `backend/app/rules/` não mudou desde a Sprint 5; os testes de regras também não. Ver [matriz](matriz-regras-testes.md) e a [rastreabilidade](evidencias-testes.md#2-rastreabilidade-respostas-regra-categoria) (22 de 22 casos na `main`). |
| M2. Aprovação dos testes automatizados | **100%** (299 de 299 no backend; 95 de 95 no frontend) | 100% na `main` | [Execução 46308234411](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46308234411), `main` no commit `14a8536` (PR #97); jobs `backend`, `frontend` e `demo` aprovados. A execução local do QA no mesmo commit deu o mesmo resultado, com cobertura de 97% no backend e 92,7% no frontend ([evidências](evidencias-testes.md)). |
| M3. Testes de segurança aprovados | **100%** (5 de 5) | 100% | TS-01 passa a percorrer `app.routes`, como define o Quadro 26 (PR #92, issue #83), e ganhou um teste de controle que prova que uma rota sem proteção faria o caso falhar. |
| M4. Conclusão da sprint | **Parcial: 40%** (4 de 10) no dia 4 de 14 | ≥ 80% (referência) | Valor de acompanhamento, não o final: a sprint termina em 09/12. Concluídas: #82, #83, #84 e #86 (contada como concluída, pois é fechada pelo PR destes registros). Ver abaixo. |
| M5. Defeitos abertos por severidade | **0** issues `bug` abertas; **0** defeitos novos; DEF-08 confirmado corrigido na `main` | 0 críticos na entrega final | Os 10 defeitos registrados estão corrigidos. Ver [Defeitos](defeitos.md). |

## Critérios de aceite da issue #86

| Critério | Situação |
| :-- | :-- |
| 24 de 24 casos aprovados, com evidência no commit final da `main` | **Atendido em `14a8536`:** os 19 automatizados na CI da `main` e os 5 de sistema no ciclo final, sobre o mesmo commit. Se a `main` receber novos PRs até a entrega, a CI do novo commit passa a ser a evidência dos automatizados, e o roteiro de sistema deve ser repetido. |
| M1 = 100%, M2 = 100% na `main`, M3 = 100% e M5 = 0 defeitos críticos | **Atendido.** |
| Métricas das Sprints 3 a 6 consolidadas no painel | **Atendido:** [painel](index.md), com a Sprint 6 em posição parcial até 09/12. |

## Tarefas da issue #86

| Tarefa | Situação |
| :-- | :-- |
| Conferir cada PR da sprint contra o Quadro 26 | Feito: [Conferência dos PRs da Sprint 6](conferencia-prs-sprint-6.md) (#92 a #97). |
| Registrar a CI da `main` como evidência dos automatizados | Feito: execução 46308234411 (`14a8536`). |
| Ciclo final do roteiro de sistema na `main`, com o ambiente montado só pelo README | Feito: [ciclo final](#roteiro-de-sistema-ciclo-final), 5 de 5 aprovados. |
| Atualizar a observação do TS-01 depois da #83 | Feito na proposta do [Quadro 26 da Sprint 6](quadro-26-sprint-6.md). |
| Registrar defeitos e atualizar `defeitos.md` | Feito: DEF-08 corrigido (#82, PR #93), confirmado pelo ciclo final; nenhum defeito novo. |
| M1 a M5 em `sprint-6.md` e `metricas.csv`; painel com as Sprints 3 a 6 | Feito, com M4 parcial. |
| Job `mkdocs build --strict` em todo PR para a `docs` (ação do DEF-09) | Feito no workflow `ci.yml` da `docs`. Passa a valer quando o PR desta issue for mesclado. |
| Propor o Quadro 26 final em nova versão da Visão | Feito: Visão v2.10, no mesmo PR na `docs`. |

## Roteiro de testes na Sprint 6

Casos automatizados (Visão, Quadro 26). Evidência: [execução 46308234411](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46308234411) da CI na `main`.

| Grupo | Casos | Status | Mudança na sprint |
| :-- | :-- | :--: | :-- |
| Unitários | TU-01 a TU-07 | Aprovados | Nenhuma no código de regras. |
| Integração | TI-01 a TI-07 | Aprovados | Nenhum caso do roteiro mudou. O teste de `GET /api/checkins/hoje` (`test_today_returns_204_without_checkin`) e o TS-03 passam a esperar **204** sem check-in no dia, no lugar de 404 (PR #95; Arquitetura v2.6, PR #96). |
| Segurança | TS-01 a TS-05 | Aprovados | **TS-01** percorre `app.routes` (PR #92): a lista de rotas protegidas vem do próprio aplicativo, e `test_ts01_control_unprotected_hidden_route_fails_verification` cria uma rota sem autenticação, fora do contrato OpenAPI, e confirma que a verificação a detecta. A observação da Sprint 4 ("percorre o contrato OpenAPI") deixa de valer. |

<a id="roteiro-de-sistema-ciclo-final"></a>
### Roteiro de sistema, ciclo final

**Ambiente:** demonstração (Quadro 25) montada **só com os passos do README** da `main` `14a8536`: `cp .env.example .env` com `SECRET_KEY` preenchida, `docker compose up --build --detach --wait`, `python -m app.seed_materiais` (7 materiais) e `python -m app.seed_demo`. Para não reaproveitar o banco de desenvolvimento, o ambiente rodou em um projeto Compose separado, com banco novo e as portas `WEB_PORT=8081` e `DB_PORT=5433` (variáveis previstas no `.env`). Seguir só o README carregou o catálogo, o que **confirma a correção do DEF-08**.

**Navegador:** Google Chrome, conduzido pelo script [`roteiro-tsi.mjs`](evidencias/sprint-6/roteiro-tsi.mjs), reescrito para a interface atual (check-in em duas etapas com botões de opção, PR #95). O script repete os passos do Quadro 26, confere o resultado esperado na tela e na resposta da API e salva as capturas; o QA conferiu as capturas antes de registrar o status. Os usuários são criados pelo próprio roteiro, com e-mails fictícios.

| Execução | Data | Commit | Resultado | Registro |
| :--: | :-- | :-- | :-- | :-- |
| 1 | 29/11/2026, 17h53 | `main` `14a8536` | **Todos aprovados.** | [`execucao.txt`](evidencias/sprint-6/execucao.txt) |

**Resultado da execução:**

| ID | Status | Resultado obtido | Evidência | Ciclos |
| :-- | :--: | :-- | :-- | :--: |
| TSI-01 | **Aprovado** | Cadastro, login e check-in (P1 = Ruim, demais favoráveis, P5 = Não). A API devolve 201, tag HUMOR e 1 material da regra R-D2. A tela mostra "Depressão – Saúde de A a Z" (Ministério da Saúde) e, em "Por que estou vendo isto?", o motivo da R-D2. "Abrir no site oficial" tem `target="_blank"` e `rel="noopener noreferrer"` e abriu em nova aba a página do gov.br. O histórico mostra o check-in do dia com o tema Humor. | [etapa 1](evidencias/sprint-6/tsi01-04-checkin-etapa1.png), [etapa 2](evidencias/sprint-6/tsi01-05-checkin-etapa2.png), [conteúdos do dia](evidencias/sprint-6/tsi01-06-apos-checkin.png), [motivo](evidencias/sprint-6/tsi01-07-motivo-aberto.png), [fonte oficial](evidencias/sprint-6/tsi01-08-fonte-oficial.png), [histórico](evidencias/sprint-6/tsi01-09-historico.png) | 6 |
| TSI-02 | **Aprovado** | Com P5 = Sim, a API devolve nível CRISE, sem tags e sem recomendações, e a tela vai para a Ajuda Imediata (`/risco`) com CVV 188 e SAMU 192, sem nenhum material. Reabrir o check-in do dia leva de novo à Tela de Ajuda. | [P5 = Sim](evidencias/sprint-6/tsi02-05-checkin-etapa2.png), [Tela de Ajuda](evidencias/sprint-6/tsi02-06-apos-checkin.png), [reabertura](evidencias/sprint-6/tsi02-07-reabrir-checkin.png) | 6 |
| TSI-03 | **Aprovado** | "Concluir avaliação" sem respostas é bloqueado, com a lista das perguntas que faltam; o botão "Preciso de ajuda agora" fica visível. Com o perfil B, a API devolve 10/5, moderada/leve, nível atenção e 2 recomendações (R-A3). A tela mostra "Este resultado não é um diagnóstico", a orientação "Procurar a UBS", os escores com a faixa marcada e os 2 materiais com motivo. O histórico lista a avaliação, e o resultado reaberto por ele é o mesmo. | [envio bloqueado](evidencias/sprint-6/tsi03-04-envio-bloqueado.png), [perfil B](evidencias/sprint-6/tsi03-05-perfil-b-preenchido.png), [resultado](evidencias/sprint-6/tsi03-06-resultado.png), [histórico](evidencias/sprint-6/tsi03-07-historico.png), [resultado pelo histórico](evidencias/sprint-6/tsi03-08-resultado-pelo-historico.png) | 6 |
| TSI-04 | **Aprovado** | Sem sessão, o botão "Preciso de ajuda agora" aparece na tela de login e abre a Tela de Ajuda com CVV 188 e SAMU 192. | [login](evidencias/sprint-6/tsi04-01-login-sem-sessao.png), [Tela de Ajuda](evidencias/sprint-6/tsi04-02-tela-ajuda.png) | 6 |
| TSI-05 | **Aprovado** | Usuário com um check-in exclui a conta pela página inicial: confirmação "Excluir sua conta?", `DELETE /api/me` → 204, o usuário sai da conta e vai para o login; entrar de novo com as mesmas credenciais mostra "E-mail ou senha incorretos." | [confirmação](evidencias/sprint-6/tsi05-07-confirmacao.png), [após excluir](evidencias/sprint-6/tsi05-08-apos-excluir.png), [login falha](evidencias/sprint-6/tsi05-09-login-falha.png) | 4 |

**Verificações adicionais (mesma execução):**

- **R10 pela avaliação (perfil D do Quadro 19):** item 9 do PHQ-9 em "Vários dias" e o resto em "Nenhuma vez" → API com nível CRISE e sem recomendações; a tela vai para a Ajuda Imediata ([captura](evidencias/sprint-6/perfild-01-tela-ajuda.png)).
- **TS-03 pela interface:** outro usuário que abre `/avaliacoes/{id}` da avaliação do perfil B vê "Avaliação não encontrada", sem nenhum dado dela ([captura](evidencias/sprint-6/perfild-02-avaliacao-de-outro-usuario.png)).

"Ciclos" segue a [metodologia](metodologia.md#ciclos-e-reparos): soma as 5 execuções do ciclo 1 (3 no TSI-05) com a execução do ciclo final. Nenhum reparo no produto foi necessário no ciclo final.

## Conclusão da sprint (M4, parcial)

Issues abertas para a Sprint 6 (#82 a #91), na posição de 29/11:

| Issue | Item | Estado | Contagem |
| :-- | :-- | :--: | :--: |
| #82 | DEF-08: catálogo no ambiente de demonstração | Fechada (PR #93) | Concluído |
| #83 | TS-01 percorre `app.routes` | Fechada (PR #92) | Concluído |
| #84 | Ajustes da conferência da Sprint 5 no frontend | Fechada (PR #94) | Concluído |
| #85 | Revisão posterior dos 7 PRs da Sprint 5 sem aprovação | Aberta | Pendente |
| #86 | Acompanhamento de QA da Sprint 6 | Fechada pelo PR destes registros | Concluído |
| #87 | Arquitetura final conferida com a `main` (v2.7) | Aberta | Pendente |
| #88 | README final da `main` | Aberta | Pendente |
| #89 | PDFs ABNT finais da Visão e da Arquitetura | Aberta | Pendente |
| #90 | Apresentação e demonstração final | Aberta | Pendente |
| #91 | PO: revisão da Sprint 5, planejamento da Sprint 6 e encerramento | Aberta | Pendente |
| | **Total** | | **4 de 10 (40%)** |

O PR #95 (navegação interativa e check-in em duas etapas) não tem issue própria e não entra na contagem. As seis pendências são de documentação, processo e entrega, e nenhuma depende de código novo. O valor final da M4 deve ser registrado na revisão da sprint, em 09/12.

**Critérios de replanejamento (Visão, seção 2.6):** nenhum acionado até aqui. Não há item Must pendente de código, e o critério 3 olha a conclusão final.

## Integração contínua na sprint

Execuções do workflow `CI` de 26/11 a 29/11/2026.

| Evento | Execuções | Aprovadas | Reprovadas | Canceladas |
| :-- | :--: | :--: | :--: | :--: |
| Pull request | 9 | 9 | 0 | 0 |
| Push (`developer`) | 5 | 5 | 0 | 0 |
| Push (`main`) | 1 | 1 | 0 | 0 |
| Push (`docs`, publicação do site) | 1 | 1 | 0 | 0 |

Nenhuma execução reprovada na sprint até aqui (na Sprint 5, 2 de 19 em PR). O único push na `main` foi o merge do PR #97 ([execução 46308234411](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46308234411)), com 299 testes no backend, 95 no frontend e o job `demo` conferindo o catálogo pela API.

## Conferência dos PRs

A conferência de cada PR da sprint está em [Conferência dos PRs da Sprint 6](conferencia-prs-sprint-6.md). Resumo: os seis PRs (#92 a #97) tiveram aprovação antes do merge, contra 6 de 13 na Sprint 5. Uma observação de processo: dois commits foram enviados direto na `developer`, sem PR próprio, e só passaram por revisão no PR #97.

## Pendências até a entrega

1. Se a `main` receber novos PRs até 09/12, registrar a CI do commit final e repetir o roteiro de sistema com `roteiro-tsi.mjs`.
2. PO (#91): planejamento da Sprint 6, Visão final (o PO pode numerar como v3.0) com o [Quadro 26 proposto](quadro-26-sprint-6.md) e percentuais das Sprints 5 e 6 no Quadro 8 (a Sprint 5 ainda aparece com 0%).
3. Registrar o valor final da M4 da Sprint 6 na revisão de 09/12.
4. #85: revisão posterior dos PRs da Sprint 5 mesclados sem aprovação.
