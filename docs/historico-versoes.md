# Histórico de versões

Esta página registra todas as versões dos documentos do projeto. **A versão mais recente de cada documento é a que vale**; as anteriores ficam aqui apenas como registro da evolução.

## Visão do Produto e do Projeto

| Data | Versão | Descrição | Autor |
| :--: | :--: | :-- | :-- |
| 30/09/2026 | 1.0 | Atualização do nome do produto para Sintoniza e definição das responsabilidades iniciais da equipe. | Equipe do projeto |
| 15/10/2026 | 2.0 | Reformulação após o feedback da apresentação: fluxo principal especificado (check-in diário, avaliação quinzenal com PHQ-9 e GAD-7, tabela de decisão, regras de seleção e catálogo curado de fontes oficiais); redução de escopo (remoção dos perfis Administrador e Curador, de lembretes e de IA); estratégia e roteiro de testes detalhados, incluindo testes de vazamento de dados; GQM revisado; replanejamento das sprints 3 a 6. | Grupo Lamport |
| 18/10/2026 | 2.1 | Revisão de escopo para manter apenas compromissos essenciais: remoção dos requisitos não funcionais de interface responsiva, execução com Docker Compose, publicação em nuvem e verificação automática de links; remoção das metas de usabilidade, desempenho, capacidade e cobertura de código e dos testes associados; remoção dos itens Should e Could não essenciais; testes de segurança concentrados em cinco casos; requisitos e roteiro de testes renumerados. | Grupo Lamport |
| 29/10/2026 | 2.2 | Replanejamento ao fim da Sprint 3 pelo critério 1 da seção 2.6: itens Must não concluídos passam à Sprint 4 e o único item Should (R07) sai do escopo. Decisão do PO: P1 a P4 do check-in passam a ser opcionais; P5 continua obrigatória. | Grupo Lamport |
| 11/11/2026 | 2.3 | Decisões do PO sobre as divergências entre documento e código levantadas na issue #22: R02 e TI-02 passam a incluir o limite de tentativas de login (bloqueio por 15 min após 5 falhas seguidas); a lista de rotas públicas do TS-01 passa a incluir `/api/terms` e `/api/health`. | Grupo Lamport |
| 11/11/2026 | 2.4 | Revisão da Sprint 4 pelo QA (issue #10): Quadro 26 com status, evidência (execução da CI na `main`), reparos e ciclos dos casos previstos até a Sprint 4; seção 6.1, item 5, e legenda da seção 6.2 atualizadas. | Grupo Lamport |
| 12/11/2026 | 2.5 | Correções do registro da Sprint 4 no Quadro 26 (issue #10): status do TU-06 com a divergência de R-S1 (ordem de prioridade sem AJUDA_PROFISSIONAL no código) e o material menos recente não verificado; ciclos do TI-01 (2) e do TS-01 (3) alinhados aos reparos registrados; observação de que o teste do TS-01 percorre o contrato OpenAPI. | Grupo Lamport |
| 15/11/2026 | 2.6 | Revisão da Sprint 4 pelo PO e planejamento da Sprint 5: percentuais de conclusão das Sprints 2 a 4 no Quadro 8; replanejamento pelo critério 1 da seção 2.6, com as recomendações do check-in (R06) passando à Sprint 5; decisão do PO sobre o DEF-02 (o Quadro 20 permanece); situação do catálogo e risco R6 atualizados. | Grupo Lamport |
| 15/11/2026 | 2.7 | Decisão do PO no planejamento da Sprint 5 (DP-1): Quadro 18 com o motivo exibido para cada tag gerada pela avaliação, e regra gravada nas recomendações da avaliação (R-S5). | Grupo Lamport |
| 25/11/2026 | 2.8 | Conferência do catálogo pelo PO: os 7 materiais aprovados pela regra 3 da seção 4.5.4; Quadro 21 com o catálogo completo. | Grupo Lamport |
| 25/11/2026 | 2.9 | Revisão da Sprint 5 pelo QA (issue #62): Quadro 26 com status, evidência, reparos e ciclos; TU-06, TI-03, TI-05, TI-06, TI-07 e TS-03 aprovados; ciclo 1 do roteiro de sistema com TSI-01 a TSI-05 aprovados; seção 6.1, item 5, atualizada. | Grupo Lamport |
| 29/11/2026 | 2.10 | Acompanhamento da Sprint 6 pelo QA (issue #86): Quadro 26 com a evidência da CI na `main` (PR #97) e o ciclo final do roteiro de sistema (TSI-01 a TSI-05 aprovados); observação do TS-01 retirada (PR #92); seção 6.1, item 5, atualizada. | Grupo Lamport |
| 30/11/2026 | **3.0** (vigente) | Revisão da Sprint 5 pelo PO e planejamento da Sprint 6, a última do projeto: Sprint 5 com 90% no Quadro 8 (15 de 16, com revisão posterior dos 7 PRs mergeados sem aprovação); entregáveis da Sprint 6 detalhados no Quadro 8; seção 2.3 atualizada. | Grupo Lamport |

### Principais mudanças entre versões

??? abstract "1.0 → 2.0"
    - **Produto:** de "app de saúde mental" genérico (React Native ou web) para **aplicação web** com dois formulários definidos: check-in diário (P1–P5) e avaliação quinzenal (PHQ-9 + GAD-7).
    - **Regras:** recomendação passa a ser uma tabela de decisão explícita (R-D, R-A, R-S) com valores-limite publicados, implementada como funções puras.
    - **Conteúdo:** catálogo curado de links oficiais (gov.br, OPAS/OMS, CVV) em arquivo versionado, sem API externa.
    - **Perfis:** removidos Administrador e Curador; ficam Visitante e Usuário.
    - **Equipe:** entrada de Júlio Barros de Oliveira (frontend).
    - **Backlog:** passa de 17 para 22 requisitos, com critérios de aceite e testes vinculados.
    - **Testes e GQM:** roteiro com TU, TI, TS, TSI e TNF; GQM com 13 métricas (M1–M13).
    - **Sprints 3 a 6 replanejadas:** regras e catálogo na Sprint 3; check-in na 4; avaliação e histórico na 5.

??? abstract "2.0 → 2.1"
    - **Requisitos removidos:** interface responsiva (R22), Docker Compose como requisito (R20), publicação em nuvem (R21), verificação automática de links (R16), avaliação de utilidade (R17), biblioteca de materiais (R18), gráfico de humor (R14), aviso de avaliação pendente (R10).
    - **Backlog renumerado:** 14 requisitos (R01–R14). O único Should é R07; não há itens Could.
    - **Catálogo:** mínimo de 1 material ativo por tag (antes: 2 por tag, 12 no total).
    - **Testes:** removidos TU-09, TU-10, TI-08, TS-06 a TS-09, TSI-06 e TNF-01 a TNF-03; segurança concentrada em TS-01 a TS-05.
    - **GQM:** reduzido a 5 métricas (M1–M5); sem metas de usabilidade, desempenho ou cobertura.
    - **Processo:** acompanhamento semanal; merge direto na `main` após CI e revisão; Definição de Pronto simplificada.
    - **Riscos:** removido o risco de hospedagem gratuita; riscos renumerados (R1–R9).

??? abstract "2.1 → 2.2"
    - **Replanejamento (seção 2.6, critério 1):** a Sprint 3 terminou sem os itens Must módulo de regras (TU-01 a TU-07), catálogo (R13), termos (R03), Tela de Ajuda e botão (R10 no frontend, R11) e pendências da Sprint 2. Esses itens passam à Sprint 4, antes do check-in (Quadros 8, 13, 14 e 26).
    - **Requisito removido:** convite para avaliação (R07, único item Should), com a regra R-D7 e o teste TU-08. A numeração dos demais requisitos foi mantida. Não há mais itens Should.
    - **Check-in diário:** P1 a P4 passam a ser opcionais; sem resposta, o valor é nulo e a regra correspondente não é acionada (seção 4.5.1 e TU-05). P5 continua obrigatória. As perguntas, as escalas e os limites das regras não mudaram.

??? abstract "2.2 → 2.3"
    - **Origem:** decisões do PO sobre as divergências entre documento e código levantadas na issue #22. Em cada caso, o documento passou a descrever o que o código já fazia e a CI já testava.
    - **R02 e TI-02:** limite de tentativas de login (5 falhas seguidas bloqueiam novas tentativas por 15 min, com resposta 429, também para e-mail inexistente). Já implementado e testado; agora é compromisso documentado.
    - **TS-01:** a lista de rotas públicas passa a incluir `/api/terms` (versão dos termos exibida no cadastro, R03) e `/api/health` (verificação de saúde no Docker Compose e na CI). `POST /api/auth/logout` exige token e já era previsto no R02 ("sair descarta o token").

??? abstract "2.3 → 2.4"
    - **Origem:** revisão da Sprint 4 pelo QA (issue #10), conforme a seção 6.1, item 5.
    - **Quadro 26:** colunas Evidência, Reparos e Ciclos; status dos casos previstos até a Sprint 4 com a execução da CI na `main` (commit `886e00b`) como evidência: 13 aprovados, 3 parciais (TU-06, TI-05, TS-03) e 1 não atendido (TI-03).
    - **Seções 6.1 e 6.2:** texto sobre os resultados obtidos e legenda das colunas de acompanhamento.
    - O Quadro 8 (percentual de conclusão) e a Arquitetura não mudaram.

??? abstract "2.4 → 2.5"
    - **Origem:** conferência do registro da Sprint 4 publicado na v2.4 (issue #10).
    - **TU-06:** o status passa a citar que o código não inclui AJUDA_PROFISSIONAL na ordem de prioridade (R-S1, DEF-02) e que o material menos recente não é verificado. O caso continua parcial.
    - **TI-01 e TS-01:** ciclos alinhados aos reparos registrados. O TI-01 passa a 2 (o DEF-04 impedia o resultado esperado até o reparo no PR #39) e o TS-01 passa a 3 (reparos nos PRs #33 e #39, como o TS-04).
    - **TS-01:** observação de que o teste percorre o contrato OpenAPI, e não `app.routes`; hoje as duas listas de rotas coincidem.
    - Os demais casos, o Quadro 8 e a Arquitetura não mudaram.

??? abstract "2.5 → 2.6"
    - **Origem:** revisão da Sprint 4 pelo PO e planejamento da Sprint 5 ([Planejamento da Sprint 5](sprints/sprint-5.md)).
    - **Quadro 8:** percentuais de conclusão das Sprints 2 (100%), 3 (20%) e 4 (80%), calculados pela métrica M4 pelos critérios de aceite e arredondados para baixo ao múltiplo de 10%. A Sprint 5 passa a se chamar "Pendências da Sprint 4, avaliação e histórico".
    - **Replanejamento (seção 2.6, critério 1):** as recomendações do check-in (R06), com TI-03, TI-05 e o TU-06 completo, passam à Sprint 5, antes da avaliação. Não havia item Should para retirar; a capacidade vem do histórico de check-ins (R12), entregue na Sprint 4. Quadro 13 (C02 nas Sprints 4 e 5), Quadro 14 (R06 nas Sprints 4–5) e risco R6 atualizados.
    - **Decisão do PO sobre o DEF-02 (#46):** o Quadro 20 não muda. R-S1 (ordem com AJUDA_PROFISSIONAL), R-S2 (material recomendado há mais tempo), R-S3 (sem rótulo próprio no casamento de tags), R-S5 (regra de origem, ex.: R-D4) e R-S6 (sem material, só a orientação do nível) valem como estão; o código e os testes de `selecionar_materiais` se ajustam a eles.
    - **Seção 4.5.4:** o material com a tag SONO já está no catálogo; a conferência dos materiais pelo PO fica para a Sprint 5, e o Quadro 21 só muda depois dela.
    - Perguntas, regras, limites, requisitos e roteiro de testes não mudaram.

??? abstract "2.6 → 2.7"
    - **Origem:** decisão DP-1 do PO no [planejamento da Sprint 5](sprints/sprint-5.md#4-decisoes-pendentes-do-po).
    - **Quadro 18:** nova coluna com o motivo exibido ao usuário para cada tag gerada por R-A2, R-A3 e R-A4, no lugar da lacuna entre o Quadro 18 e a R-S5 (o check-in já tinha os motivos no Quadro 16).
    - **Seção 4.5.2:** nas recomendações da avaliação, a regra gravada é a que definiu o nível (R-A2, R-A3 ou R-A4) e o motivo é o da tag do material.
    - Limites, níveis, orientações, requisitos e roteiro de testes não mudaram.

??? abstract "2.7 → 2.8"
    - **Origem:** tarefa do PO no [planejamento da Sprint 5](sprints/sprint-5.md#32-tarefas-do-po) (issue #63).
    - **Seção 4.5.4:** o PO conferiu os 7 materiais de `catalog/materiais.yaml` pela regra 3, em 25/11/2026: fonte oficial em domínio permitido, link abrindo com o título informado e tag adequada ao assunto. Nenhum material foi alterado ou marcado como inativo.
    - **Quadro 21:** deixa de ser uma amostra e passa a listar o catálogo completo; entra o material de SONO (`durma-bem-viva-melhor-ms`), que já estava no arquivo desde a Sprint 4.
    - Regras do catálogo, requisitos, roteiro de testes e Arquitetura não mudaram.

??? abstract "2.8 → 2.9"
    - **Origem:** revisão da Sprint 5 pelo QA (issue #62); detalhes em [Métricas da Sprint 5](metricas/sprint-5.md).
    - **Quadro 26:** TU-06, TI-03, TI-05 e TS-03 passam de parcial ou não atendido a aprovado (PRs #66, #67 e #70); TI-06 aprovado (PR #69); TI-07 aprovado (PR #73, `DELETE /api/me`); no ciclo 1, TSI-01 (após o PR #71, DEF-06), TSI-02, TSI-03 (após os PRs #75 e #77, DEF-07), TSI-04 e TSI-05 (antecipado da Sprint 6) aprovados. Os 24 casos do roteiro ficam aprovados. A evidência dos automatizados passa a ser a execução da CI na `main`, depois do PR #80 (`developer` → `main`).
    - **Seção 6.1, item 5:** resultados da Sprint 5.
    - Regras, limites, requisitos, Quadro 8 e Arquitetura não mudaram. O percentual da Sprint 5 no Quadro 8 é registrado pelo PO.

??? abstract "2.9 → 2.10"
    - **Origem:** acompanhamento da Sprint 6 pelo QA (issue #86); detalhes em [Métricas da Sprint 6](metricas/sprint-6.md).
    - **Quadro 26:** a evidência dos 19 casos automatizados passa a ser a execução da CI na `main` depois do PR #97 (commit `14a8536`). TS-01 deixa de ter a observação sobre o contrato OpenAPI: o teste percorre `app.routes` e tem um teste de controle (PR #92, issue #83); ciclos 3 → 4. TSI-01 a TSI-05 aprovados no ciclo final, no ambiente de demonstração montado só pelos passos do README (confirma a correção do DEF-08); ciclos 5 → 6 (TSI-05: 3 → 4). Os 24 casos seguem aprovados.
    - **Seção 6.1, item 5:** resultados do ciclo final.
    - Regras, limites, requisitos, Quadro 8 e Arquitetura não mudaram. Os percentuais das Sprints 5 e 6 no Quadro 8 são registrados pelo PO.

??? abstract "2.10 → 3.0"
    - **Origem:** revisão da Sprint 5 pelo PO (28/11/2026) e planejamento da Sprint 6; detalhes em [Planejamento da Sprint 6](sprints/sprint-6.md).
    - **Quadro 8:** Sprint 5 com 90% (15 de 16 itens pelos critérios de aceite; a #63 não foi concluída porque o quadro no GitHub Projects não foi montado). Os PRs #66, #67, #70, #71, #72, #74 e #76, mergeados sem revisão aprovada, recebem revisão posterior na Sprint 6 (#85). Entregáveis da Sprint 6 detalhados: DEF-08, TS-01 por `app.routes`, revisão posterior, ciclo final do roteiro de sistema, documentos finais, demonstração e release `v1.0.0`.
    - **Seção 2.3:** nenhum critério de replanejamento acionado ao fim da Sprint 5; a Sprint 6 não recebe requisito novo.
    - Regras, limites, requisitos, roteiro de testes e Arquitetura não mudaram.

## Documento de Arquitetura

| Data | Versão | Descrição | Autor(es) |
| :--: | :--: | :-- | :-- |
| 05/10/2026 | 1.0 | Elaboração inicial do Documento de Arquitetura do Sintoniza, alinhada à Visão do Produto e do Projeto. | Grupo Lamport |
| 07/10/2026 | 1.1 | Revisão conforme feedback: critérios de indicador crítico, fluxo de segurança, cliente web em React, dependências dos pacotes, modelo de classes, visão de implantação e rastreabilidade. | Grupo Lamport |
| 15/10/2026 | 2.0 | Alinhamento à Visão v2.0: remoção dos perfis Administrador e Curador e do componente de administração; módulo de regras como funções puras com contrato documentado; catálogo versionado em arquivo com carga por seed; avaliação quinzenal PHQ-9/GAD-7; dois diagramas de atividades (check-in e avaliação); contrato da API; restrições de segurança verificáveis por testes; Docker Compose como implantação obrigatória. | Grupo Lamport |
| 18/10/2026 | 2.1 | Alinhamento à Visão v2.1: remoção das metas de desempenho, capacidade e cobertura de código, da publicação em nuvem, do verificador automático de links, da auditoria de dependências e da avaliação de utilidade dos materiais; restrições de segurança limitadas ao que é verificado pelos testes TS-01 a TS-05; características de qualidade descritas sem metas numéricas. | Grupo Lamport |
| 29/10/2026 | 2.2 | Alinhamento à Visão v2.2: P1 a P4 opcionais; retirada do convite para avaliação; respostas do check-in na API com `p1` a `p5` na entrada e na saída; prefixo `/api` corrigido na Figura 3. | Grupo Lamport |
| 11/11/2026 | 2.3 | Decisões do PO sobre as divergências entre documento e código levantadas na issue #22: inclusão de `POST /api/auth/logout`, `GET /api/terms` e `GET /api/health` no Quadro 6; entidade Consentimento na Figura 6, no lugar dos campos de termos e maioridade em Usuario; limite de tentativas de login na seção 2.4; Quadro 4 e Figura 5 com os pacotes reais do backend (`application`, `core`, `infrastructure`); campos da API em português, exceto os do token (seção 2.4, item 6). | Grupo Lamport |
| 12/11/2026 | 2.4 | Alinhamento à Visão v2.6 (planejamento da Sprint 5): prefixo `/api` corrigido na rota de envio da avaliação na Figura 4, como no Quadro 6. A decisão do PO sobre o DEF-02 mantém o contrato de `selecionar_materiais` do Quadro 5. | Grupo Lamport |
| 15/11/2026 | 2.5 | Decisões do PO no planejamento da Sprint 5 (DP-2 e DP-3): recomendações em `GET /api/checkins/hoje`; `GET /api/avaliacoes/{id}` com os campos de `POST /api/avaliacoes`; campos de cada recomendação nas respostas. | Grupo Lamport |
| 29/11/2026 | 2.6 | Decisão do PO sobre a divergência do PR #95: `GET /api/checkins/hoje` responde 204, sem corpo, quando ainda não há check-in no dia, em vez de 404. | Grupo Lamport |
| 29/11/2026 | **2.7** (vigente) | Conferência final com o código da `main` (issue #87): `TokenRevogado` (`revoked_tokens`, com cascata a partir de `Usuario`) e `TentativaLogin` (`login_attempts`, removida pelo resumo SHA-256 do e-mail em `DELETE /api/me`, conforme o TI-07) na Figura 6 e na seção 2.5.3; `criado_em` em `CheckinDiario`; campos completos de saída no Quadro 6; módulos e componentes reais do frontend no Quadro 4 e na Figura 5. | Grupo Lamport |

### Principais mudanças entre versões

??? abstract "1.1 → 2.0"
    - Módulos `presentation / application / recommendation / content / infrastructure` substituídos por `api / security / services / rules / domain / persistence / catalog`.
    - Removidos EventoCritico, Consentimento, Conteúdo e AvaliaçãoRecomendação; entram CheckinDiario, Avaliacao, Material e Recomendacao. O nível CRISE fica registrado no próprio check-in ou avaliação.
    - A regra de risco "humor mínimo em três check-ins seguidos" saiu; o risco passa a ser indicado por P5 = Sim ou pelo item 9 do PHQ-9 ≥ 1.
    - Implantação muda de nuvem a definir para Docker Compose (web, api, db).
    - Inclusão do contrato das funções de regras (Quadro 5) e do contrato da API REST (Quadro 6).

??? abstract "2.0 → 2.1"
    - Removidas as metas de desempenho (p95 < 1000 ms), capacidade (50/20 usuários) e cobertura (rules ≥ 90%, backend ≥ 60%).
    - Removidos o verificador de links, o pip-audit/npm audit, as restrições CORS/logs como metas verificáveis e a rota `PATCH /api/recomendacoes/{id}`.
    - A CI passa a executar apenas os testes automatizados (pytest com PostgreSQL de teste).
    - Docker Compose deixa de ser requisito e vira forma de execução para desenvolvimento e demonstração.
    - Restrições de banco reduzidas a três: unicidade de (usuario_id, data), unicidade de e-mail e slug, e chaves estrangeiras com cascata.

??? abstract "2.1 → 2.2"
    - Figura 6: `humor`, `ansiedade`, `sono` e `sobrecarga` passam a ser opcionais (nulos quando sem resposta). Figura 3 e Quadro 5: `avaliar_checkin` aceita p1 a p4 nulos, e resposta nula não aciona regra.
    - Removidos a função `deve_convidar_avaliacao`, o desvio de convite da Figura 3, o campo `convite` da resposta de `POST /api/checkins` e o TU-08 (requisito R07 retirado na Visão v2.2).
    - Quadro 6: as respostas do check-in usam `p1` a `p5` na entrada e na saída das rotas; o serviço converte para os campos do domínio. `GET /api/checkins/hoje` e `GET /api/checkins` passam a indicar os campos da saída.
    - Figura 3: rotas corrigidas para `GET /api/checkins/hoje` e `POST /api/checkins`, como no Quadro 6 e na seção 2.4.

??? abstract "2.2 → 2.3"
    - **Origem:** decisões do PO sobre as divergências entre documento e código levantadas na issue #22.
    - **Quadro 6:** entram `POST /api/auth/logout` (usuário, R02), `GET /api/terms` (público, R01 e R03) e `GET /api/health` (público, sem requisito); `POST /api/auth/login` passa a indicar 429.
    - **Figura 6:** volta a entidade Consentimento (finalidade, versão, data), no lugar de `declarou_maioridade`, `termos_versao` e `termos_aceitos_em` em Usuario. Motivo: preservar o histórico de aceites quando os termos mudam de versão e comprovar o consentimento (LGPD, art. 8º, § 2º). O código já usava a tabela `consents`.
    - **Seção 2.4, item 5:** logout revoga o token; limite de 5 falhas de login seguidas, com bloqueio de 15 min.
    - **Quadro 4 e Figura 5:** pacotes do backend com os nomes do código: `services` → `application`, `security` → `core` (com a configuração), `persistence` → `infrastructure`; interfaces dos repositórios em `domain`; o catálogo é o arquivo `catalog/materiais.yaml` com comando seed, e não um pacote.
    - **Seção 2.4, item 6:** os campos de entrada e saída da API seguem a regra de nomes em português, exceto os do token (OAuth 2.0). O Quadro 6 já usava `senha` e `aceite_termos`; o código (`password`, `accept_terms`) será ajustado em issue própria.

??? abstract "2.3 → 2.4"
    - **Origem:** planejamento da Sprint 5 (Visão v2.6), antes das issues da avaliação quinzenal.
    - **Figura 4:** a rota de envio da avaliação passa de `POST /avaliacoes` para `POST /api/avaliacoes`, como no Quadro 6 (mesma correção feita na Figura 3 na versão 2.2).
    - **Quadro 5:** sem mudança. Com a decisão do PO sobre o DEF-02, `selecionar_materiais` continua recebendo a data da última exibição de cada material e devolvendo a regra de origem e o motivo de cada sugestão.

??? abstract "2.4 → 2.5"
    - **Origem:** decisões DP-2 e DP-3 do PO no [planejamento da Sprint 5](sprints/sprint-5.md#4-decisoes-pendentes-do-po).
    - **Quadro 6 e Figura 3 (DP-2):** `GET /api/checkins/hoje` devolve também as recomendações gravadas, para que o check-in reaberto mostre os materiais do dia, como a Figura 3 já previa.
    - **Quadro 6 (DP-3):** `GET /api/avaliacoes` e `GET /api/avaliacoes/{id}` passam a ter linhas próprias. A listagem devolve data, escores, faixas e nível (R12); o detalhe devolve os mesmos campos da resposta de `POST /api/avaliacoes` (escores, faixas, nível, orientação e recomendações).
    - **Seção 2.5.2:** cada recomendação nas respostas traz `titulo`, `fonte`, `resumo`, `url`, `regra` e `motivo`, com os nomes da Figura 6.

??? abstract "2.5 → 2.6"
    - **Origem:** decisão do PO, em 29/11/2026, sobre a divergência entre documento e código criada pelo PR #95 (frontend com navegação interativa), mergeado na `developer`.
    - **Quadro 6:** quando o usuário ainda não fez o check-in do dia, `GET /api/checkins/hoje` responde 204, sem corpo, em vez de 404. Não ter feito o check-in é um estado normal, e não um erro: com o 404, o navegador registrava um erro no console a cada abertura da página inicial e da tela do check-in.
    - **Figura 3:** as saídas da decisão "Já existe check-in hoje?" indicam os códigos de resposta (200 e 204).
    - **Seção 2.4, item 4:** sem mudança. Os recursos de outro usuário continuam respondendo 404; `GET /api/checkins/hoje` consulta apenas o check-in do próprio usuário. No TS-03, o usuário B recebe 204, sem dados do usuário A.
    - Visão, requisitos e regras não mudaram.

??? abstract "2.6 → 2.7"
    - **Origem:** conferência final do Documento de Arquitetura com o código entregue na `main` (issue #87).
    - **Figura 6 e seção 2.5.3:** inclusão das estruturas de persistência de segurança verificadas pelo TI-07 na exclusão de conta (R04): `TokenRevogado` (`revoked_tokens`), com chave estrangeira para `Usuario` e `ON DELETE CASCADE` (migração `0007`), e `TentativaLogin` (`login_attempts`), que guarda apenas o resumo SHA-256 do e-mail (para também bloquear tentativas com e-mail não cadastrado) e é removida na mesma transação de `DELETE /api/me`. Inclusão do atributo `criado_em` em `CheckinDiario`.
    - **Quadro 6:** explicitação dos campos de saída já retornados pelo código nas rotas de histórico: `id` e `nível` em `GET /api/checkins` e `GET /api/checkins/{id}`, e `id` em `GET /api/avaliacoes`.
    - **Quadro 4 e Figura 5:** alinhamento do pacote do cliente HTTP do frontend para `frontend/api` (em vez de `frontend/services/api`) e dos componentes reutilizáveis entregues (`BotaoAjuda`, `TelaAjuda`, `CardMaterial`, `ConteudosDoDia`, `ResultadoAvaliacao`, `ExcluirConta`, `Layout`).
