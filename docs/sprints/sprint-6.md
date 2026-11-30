# Sprint 6: Qualidade, entrega e encerramento

**26/11 a 09/12/2026** · Base: [Visão v3.0](../visao-produto-projeto.md) e [Arquitetura v2.7](../arquitetura.md) · Código analisado: `main` no commit `14a8536` (PR #97) · Posição em 30/11/2026 (dia 5 de 14).

Esta página registra a revisão da Sprint 5 pelo PO, a proposta de retrospectiva, o estado do produto, o backlog da Sprint 6, a última do projeto, e o andamento da sprint. O projeto termina em 09/12/2026 (Visão, Quadro 8). A sprint não recebe requisito novo: corrige o defeito e as divergências que restam, repete o roteiro de sistema na `main`, atualiza os documentos, faz a demonstração e encerra o projeto. Cada issue cita a seção ou o quadro dos documentos de que vem; o que não está neles entra como decisão do PO antes de virar código.

## 1 Revisão da Sprint 5

A conferência do QA está em [Métricas da Sprint 5](../metricas/sprint-5.md) e na [Conferência dos PRs da Sprint 5](../metricas/conferencia-prs-sprint-5.md). Pelos critérios de aceite, o PO aceitou em 28/11/2026 15 dos 16 itens comprometidos; o Quadro 8 registra 90% (15 de 16 = 93,8%, arredondado para baixo).

| Situação | Issues | Motivo |
| :-- | :-- | :-- |
| Aceitos | #51, #52, #54, #57, #58, #60, #62 | Critérios de aceite atendidos, com revisão aprovada no PR (#68, #69, #73, #75 e #77). O #65 (#52) é de documentação e foi conferido pelo QA; o defeito do merge (DEF-09) foi corrigido. |
| **Aceitos com revisão posterior** | #45, #46, #47, #53, #55, #56, #59, #61 | Critérios de aceite atendidos pela conferência do QA, mas os PRs #66, #67, #70, #71, #72, #74 e #76 foram mergeados sem revisão aprovada, o que a Definição de Pronto (Visão, seção 3) exige. Cada um recebe revisão registrada até 04/12/2026 (#85). Um defeito encontrado nessa revisão vira issue `bug` e é corrigido nesta sprint. |
| Não concluído | #63 | O quadro da Sprint 5 no GitHub Projects não foi montado (critério de aceite). As demais tarefas foram feitas: retrospectiva da Sprint 4, conferência do catálogo (Visão v2.8) e decisões DP-1 a DP-3. Por decisão do PO em 30/11/2026, o quadro não será montado (seção 2). |

**Critérios de replanejamento (Visão, seção 2.6):** nenhum foi acionado. Todos os requisitos Must previstos para a Sprint 5 foram entregues (R04, R06, R08, R09, R10 e R12), e as Sprints 4 (85,7%) e 5 (93,8%) ficaram acima de 80%.

**Observações do QA que não mudam os documentos.** Os três comportamentos abaixo atendem à Visão e à Arquitetura como estão escritas e ficam como estão. Mudar qualquer um exigiria nova versão da Visão, o que não cabe na sprint de entrega.

| Observação | Por que fica como está |
| :-- | :-- |
| No nível N2 sai sempre 1 material (um por tag, e o N2 só tem AJUDA_PROFISSIONAL), embora o catálogo tenha 4 materiais ativos com essa tag. | O R-S4 e o Quadro 18 dizem "até 2"; 1 material atende. |
| Depois de excluir a conta, o usuário vai para a tela de login. | O TSI-05 (R04) pede que, depois da confirmação, o usuário saia da conta e o login falhe; o caso foi aprovado. |
| Tokens revogados antes da migração 0007 ficam com `user_id` nulo e não são apagados com a conta. | Guardam só um identificador aleatório e a validade, sem dado pessoal, e expiram com o token. |

## 2 Retrospectiva da Sprint 5

**Proposta para a equipe confirmar** (#91), a partir dos dados da conferência do QA.

**Acompanhamento das ações da Sprint 4** (situação final da Sprint 5):

| Ação | Situação | Evidência |
| :--: | :--: | :-- |
| 1. Fechar a issue só pelo PR que atende os critérios, com o PO marcando a lista de aceite | Não seguida | As issues foram fechadas à mão, sem os critérios marcados. Os PRs vão para a `developer`, e o `Closes #n` só fecha a issue no merge na branch padrão (`main`). |
| 2. Registrar "Depende de" e só integrar depois da dependência | Seguida | Todas as issues registram a dependência, e a ordem dos merges a respeitou. O código chegou à `main` pelo PR #80. |
| 3. Cada teste do roteiro cita o ID do caso e confere todos os resultados esperados | Seguida | Os testes citam o ID (`test_tu06_*`, `test_ti03_*`, `test_ti05_*`, `test_ti06_*`, `test_ti07_*`, `test_ts03_*`), e o QA conferiu os resultados esperados caso a caso. |
| 4. Rodar `pytest` e `npm test` antes do push | Seguida | 2 de 19 execuções da CI em PR falharam (11%), contra 26% na Sprint 4. |

**Problemas da Sprint 5 e ações propostas para a Sprint 6:**

1. **A revisão obrigatória não aconteceu em 7 dos 13 PRs de código**, e o #65 (`docs`) e o #80 (`developer` → `main`) também entraram sem revisão. O README da `main` diz que `main` e `developer` são protegidas, mas a proteção não está ativa. **Ação:** ativar a proteção da `main` e da `developer` (PR com 1 aprovação e os jobs `backend`, `frontend` e `demo` obrigatórios) e da `docs` (alteração só por PR). Responsável: PO, que é administrador do repositório (#91).
2. **Os critérios de aceite continuaram sem marcar** (ação 1 da Sprint 4). **Ação:** o autor marca na issue os critérios que o PR atende e cita a issue no PR ("Atende #n"); o revisor só aprova depois de conferir a lista; o PO fecha a issue citando o PR.
3. **11 das 15 entregas foram mergeadas no último dia**, e a conferência e o roteiro de sistema ficaram para as últimas horas. **Ação:** data-limite para código na `developer` em 04/12/2026 (dia 9 de 14); de 05 a 09/12, só ciclo final, documentos e demonstração.
4. **Um merge na `docs` deixou marcadores de conflito, e a correção foi um push direto** (DEF-09). **Ação:** job com `mkdocs build --strict` em todo PR para a `docs` (#86) e push direto bloqueado pela proteção da ação 1.

**Situação das ações em 30/11/2026:**

| Ação | Situação | Evidência |
| :--: | :--: | :-- |
| 1. Proteção das branches | Não será feita (decisão do PO em 30/11/2026) | Os 8 PRs da sprint (#92 a #99) tiveram revisão aprovada antes do merge sem a proteção, e a `main` mantém o ruleset `proteger-main` (PR obrigatório). A revisão aprovada continua exigida pela Definição de Pronto e é conferida na revisão final (seção 9). Pela mesma decisão, o quadro no GitHub Projects não será montado: o andamento fica nesta página e a M4 é medida pelas issues, como o QA já faz. |
| 2. Critérios marcados na issue | Não seguida | #82, #83, #84 e #86 foram fechadas com 0 critérios marcados. Os critérios precisam ser marcados antes da revisão final (seção 9). |
| 3. Código até 04/12 | Seguida até aqui | As correções do Bloco A chegaram à `main` em 29/11 (PR #97), no dia 4 de 14. |
| 4. `mkdocs build --strict` em PR para a `docs` | Feita | Job incluído pelo PR #98 (#86). |

## 3 Estado do produto por requisito

Posição na `main` (`14a8536`), conforme o ciclo final do roteiro de sistema e a CI ([execução 46308234411](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46308234411)), registrados em [Métricas da Sprint 6](../metricas/sprint-6.md). Os 24 casos do Quadro 26 estão aprovados (Visão v2.10).

| Req. | Nome | Situação | Testes do roteiro | Pendência na Sprint 6 |
| :--: | :-- | :--: | :-- | :-- |
| R01 | Cadastrar usuário | Pronto | TI-01, TS-05 | — |
| R02 | Autenticar usuário | Pronto | TI-02, TS-02 | — |
| R03 | Termos de uso | Pronto | — | — |
| R04 | Excluir conta e dados | Pronto | TI-07, TSI-05 | Revisão posterior do PR #74 (#85) |
| R05 | Responder check-in | Pronto | TI-04 | — (rota corrigida no PR #94) |
| R06 | Receber conteúdos do dia | Pronto | TU-05, TU-06, TI-03, TSI-01 | Revisão posterior do PR #71 (#85; #66 e #67 já revisados) |
| R08 | Responder avaliação | Pronto | TU-01, TI-06, TSI-03 | — |
| R09 | Ver resultado e orientação | Pronto | TU-02 a TU-04, TI-06, TSI-03 | — |
| R10 | Ajuda Imediata por risco | Pronto | TU-04, TU-05, TI-05, TSI-02 | — |
| R11 | Botão "Preciso de ajuda agora" | Pronto | TSI-04 | — |
| R12 | Consultar histórico | Pronto | TS-03, TSI-01 | Revisão posterior dos PRs #72 e #76 (#85; #70 já revisado). Teste de clique incluído no PR #94 |
| R13 | Catálogo curado | Pronto | TU-07 | — (DEF-08 corrigido no PR #93 e confirmado no ciclo final) |
| R14 | Proteção de dados | Pronto | TS-01 a TS-05 | — (TS-01 percorre `app.routes` desde o PR #92) |

## 4 Pendências que entram na Sprint 6

| Origem | Pendência | Issue | Situação em 30/11 |
| :-- | :-- | :--: | :-- |
| Defeito aberto | DEF-08: o README e o job `demo` não carregam o catálogo | #82 | Corrigido (PR #93) |
| Documento × código | TS-01 percorre o contrato OpenAPI, e não `app.routes` (Quadro 26, desde a v2.5) | #83 | Corrigido (PR #92) |
| Conferência dos PRs | Rota `/DailyCheckin`, botão do histórico sem teste de clique (DEF-10) e mocks sem uso | #84 | Corrigido (PR #94) |
| Definição de Pronto | 7 PRs da Sprint 5 sem revisão aprovada | #85 | 3 de 7 revisados (#66, #67 e #70) |
| Quadro 8 | Ciclo final do roteiro de sistema e métricas finais | #86 | Ciclo final em 29/11 (PR #98); métricas finais em 09/12 |
| Quadro 8 | Arquitetura final (inclui `revoked_tokens` e `login_attempts`, fora da Figura 6) | #87 | Arquitetura v2.7 mergeada (PR #99) |
| Quadro 8 | README final da `main` | #88 | A fazer |
| Quadro 8 | PDFs finais da Visão e da Arquitetura | #89 | A fazer |
| Quadro 8 | Demonstração | #90 | A fazer |
| Revisão da Sprint 5 | Revisão final e encerramento | #91 | Em andamento |

**Fora do backlog:** o PR #95 reformulou a navegação e as telas do frontend sem issue, seguindo os vocabulários do check-in e da avaliação, e trocou o 404 de `GET /api/checkins/hoje` por 204. O PO registrou a decisão sobre o 204 na Arquitetura v2.6 (PR #96) antes do merge na `main`, e o ciclo final do roteiro de sistema foi feito sobre a interface nova.

## 5 Backlog da Sprint 6

Responsáveis sugeridos conforme os papéis do Quadro 7 da Visão. As issues foram criadas em 28/11/2026.

### Bloco A – Correções (código na `developer` até 02/12)

| ID | Issue | Resp. | Depende de | Requisitos e testes | Base nos documentos |
| :--: | :-- | :--: | :--: | :-- | :-- |
| #82 | [Bug] Ambiente de demonstração sobe sem o catálogo (DEF-08) | Hugo | — | R13; TSI-01, TSI-03 | Visão, R13 e Quadro 25; [DEF-08](../metricas/defeitos.md#def-08) |
| #83 | [Backend] TS-01 percorre `app.routes` | Carlos Eduardo | — | R14; TS-01 | Visão, Quadro 26 (TS-01) |
| #84 | [Frontend] Rota do check-in, teste de clique e mocks sem uso | Júlio | — | R05, R12 | [Conferência dos PRs da Sprint 5](../metricas/conferencia-prs-sprint-5.md) |
| #85 | [Processo] Revisão posterior dos 7 PRs da Sprint 5 | Revisores da issue | — | Definição de Pronto | Visão, seção 3; seção 1 desta página |

### Bloco B – Qualidade

| ID | Issue | Resp. | Depende de | Requisitos e testes | Base nos documentos |
| :--: | :-- | :--: | :--: | :-- | :-- |
| #86 | [QA] Acompanhamento da Sprint 6, ciclo final do roteiro e métricas finais | Hugo | #82, #83, #84 na `main` | Todos; 24 casos do Quadro 26; M1 a M5 | Visão, seções 5 e 6; Quadros 23 a 26 |

### Bloco C – Documentação final

| ID | Issue | Resp. | Depende de | Requisitos e testes | Base nos documentos |
| :--: | :-- | :--: | :--: | :-- | :-- |
| #87 | [Docs] Arquitetura final conferida com a `main` (v2.7) | Luiz Felipe | código na `main` | Todos (Arquitetura, seção 2.8) | Arquitetura, Quadros 4 a 6, Figuras 5 e 6, seção 2.6 |
| #88 | [Docs] README final da `main` | Vinícius | #82 | — | Visão, seção 1 e Quadros 7 e 14; Arquitetura, Quadros 4 e 6 |
| #89 | [Docs] PDFs ABNT finais | Vinícius | #87, #91 | — | Página inicial; PDFs do PR #64 |

### Bloco D – Entrega e encerramento

| ID | Issue | Resp. | Depende de | Requisitos e testes | Base nos documentos |
| :--: | :-- | :--: | :--: | :-- | :-- |
| #90 | [Entrega] Apresentação e demonstração final | Vinícius e equipe | #86 | Jornadas TSI-01 a TSI-05 | Visão, Quadros 8, 9 e 25 |
| #91 | [PO] Revisão da Sprint 5, planejamento e encerramento | Martin | — | Aceitação | Visão, seções 2.3, 2.6 e 3; esta página |

### Calendário

| Data | Marco | Issues | Situação em 30/11 |
| :--: | :-- | :--: | :-- |
| até 01/12 | Planejamento mergeado (Visão v3.0); retrospectiva da Sprint 5 registrada | #91 | Em andamento |
| 02/12 | Correções mergeadas na `developer` | #82, #83, #84 | Feito em 29/11, já na `main` (PR #97) |
| 04/12 | Fim do código: revisões posteriores, README e PR `developer` → `main` | #85, #88, #91 | Revisões em 3 de 7 |
| 05 a 07/12 | Ciclo final do roteiro de sistema na `main`; Arquitetura final | #86, #87 | Antecipados: ciclo final em 29/11 (PR #98) e Arquitetura v2.7 em 30/11 (PR #99). Se a `main` mudar, o QA repete o roteiro com o `roteiro-tsi.mjs` e registra a nova CI |
| 08/12 | Métricas finais e Quadro 26 final; ensaio da demonstração | #86, #90 | — |
| 09/12 | Revisão final, retrospectiva final, Visão v3.1 (final), PDFs, release `v1.0.0` e encerramento | #89, #91 | — |

### Ordem de execução

Em verde, o que já está feito em 30/11/2026.

```mermaid
flowchart LR
    PO["#91<br/>Planejamento<br/>(Visão v3.0)"] --> A4["#85<br/>Revisão posterior"]
    A1["#82<br/>Catálogo no ambiente (DEF-08)"] --> C2["#88<br/>README final"]
    A1 & A2["#83<br/>TS-01 por app.routes"] & A3["#84<br/>Ajustes do frontend"] --> M0["29/11<br/>developer → main (PR #97)"]
    M0 --> B1["#86<br/>Ciclo final (PR #98)"]
    M0 --> C1["#87<br/>Arquitetura v2.7 (PR #99)"]
    A4 & C2 --> M["04/12<br/>developer → main"]
    M -- "se a main mudar" --> B2["#86<br/>Roteiro repetido e métricas finais"]
    B1 --> D1["#90<br/>Demonstração"]
    B2 & C1 --> F["#91<br/>Revisão final, Visão v3.1<br/>e release v1.0.0"]
    C1 & F --> C3["#89<br/>PDFs finais"]
    classDef feito fill:#d4edda,stroke:#2e7d32,color:#1b5e20
    class A1,A2,A3,M0,B1,C1 feito
```

## 6 Metas da sprint (entrega final)

| Métrica | Meta da Sprint 6 | Posição em 29/11 ([Métricas da Sprint 6](../metricas/sprint-6.md)) | Sprint 5 |
| :-- | :--: | :--: | :--: |
| M1. Cobertura das tabelas de regras | 100% (16 de 16) | 100% | 100% |
| M2. Aprovação dos testes automatizados | 100% na `main` final | 100% (299 no backend e 95 no frontend) | 100% (298 no backend e 85 no frontend) |
| M3. Testes de segurança aprovados | 100% (5 de 5), com o TS-01 por `app.routes` | 100%, com o TS-01 por `app.routes` | 100% |
| M4. Conclusão da sprint | ≥ 80% pelos critérios de aceite | Parcial: 40% pelo estado das issues (4 de 10) | 93,8% |
| M5. Defeitos abertos | 0 críticos (Quadro 23: entrega final); nenhuma issue `bug` aberta em 09/12 | 0 abertos; 0 novos | 0 críticos; 1 aberto (DEF-08) |

## 7 Riscos acompanhados na sprint

| Risco (Visão, Quadro 10) | Por que importa nesta sprint | Ação |
| :-- | :-- | :-- |
| R6. Atraso em itens Must | É a última sprint: não há sprint seguinte para receber pendências. | Fim do código em 04/12; #82 e #86 primeiro, porque a demonstração depende delas (ambas feitas em 29/11). O que não estiver pronto até 04/12 sai da entrega e fica registrado na revisão final. |
| R3. Erro nas regras | Qualquer mudança de código perto da entrega pode alterar o encaminhamento. | A sprint não muda regras; todo PR passa pela CI e por revisão aprovada (Definição de Pronto); roteiro repetido na `main` se ela mudar depois do ciclo final. |
| R4. Vazamento de dados sensíveis | O TS-01 não via rotas fora do OpenAPI. | Resolvido: o TS-01 percorre `app.routes` desde o PR #92 (#83). |
| R8. Indisponibilidade de integrante | Fim de semestre, com provas e entregas de outras disciplinas. | Issues pequenas, com prazo; acompanhamento no quadro e redistribuição na reunião semanal. |

## 8 Critérios de encerramento do projeto

O projeto está encerrado quando, até 09/12/2026:

1. todas as issues estão fechadas pelos critérios de aceite;
2. a `main` tem o mesmo conteúdo da `developer`, com a CI verde, a tag `v1.0.0` e a release;
3. os 24 casos do Quadro 26 estão aprovados na `main` final, e não há issue `bug` aberta;
4. a Visão final (v3.1) e a Arquitetura final (v2.7) estão publicadas no site e em PDF, com o histórico de versões atualizado;
5. a revisão final da Sprint 6 e a retrospectiva final do projeto (lições aprendidas) estão registradas;
6. a demonstração foi feita;
7. as branches já mergeadas foram apagadas e os documentos foram entregues no Aprender3.

## 9 Revisão da Sprint 6

**Aguarda o fim da sprint.** O PO aceita ou rejeita cada issue pelos critérios de aceite na revisão final de 09/12. O percentual da Sprint 6 no Quadro 8 entra na Visão v3.1, a versão final. Posição em 30/11/2026:

| Issue | PR | Revisão aprovada no PR | Critérios marcados na issue | Decisão do PO |
| :--: | :--: | :-- | :--: | :--: |
| #82 | #93 | Sim (Martin) | 0 de 3 | Aguarda |
| #83 | #92 | Sim (Hugo) | 0 de 3 | Aguarda |
| #84 | #94 | Sim (Martin) | 0 de 3 | Aguarda |
| #85 | — (revisões nos PRs da Sprint 5) | — | 0 de 2 | Aguarda |
| #86 | #98 | Sim (Martin) | 0 de 3 | Aguarda |
| #87 | #99 | Sim (Martin) | 0 de 3 | Aguarda |
| #88 | — | — | 0 de 3 | Aguarda |
| #89 | — | — | 0 de 2 | Aguarda |
| #90 | — | — | 0 de 2 | Aguarda |
| #91 | este registro | — | 0 de 3 | Aguarda |
