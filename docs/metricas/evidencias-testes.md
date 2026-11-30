# Evidências de testes e rastreabilidade das classificações

Página feita em resposta ao ponto de atenção do Ponto de Controle: "demonstrar testes dos fluxos de check-in, classificação, recomendação e encaminhamento para situações críticas, com procedimentos, resultados e evidências", e "a correspondência entre respostas, regras de pontuação e categorias geradas, utilizando casos de teste que preservem a privacidade dos usuários".

**Posição:** 29/11/2026, `main` no commit `14a8536` (PR #97), com todas as entregas da Sprint 6 até essa data. A execução foi feita pelo QA, localmente, com PostgreSQL 16 de teste, e confere com a [execução 46308234411](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46308234411) da CI no mesmo commit. Os logs completos estão em [pytest.txt](evidencias/sprint-6/pytest.txt) e [vitest-cov.txt](evidencias/sprint-6/vitest-cov.txt).

**Commit final da `main`:** em 30/11, a `main` recebeu o PR #102 (`0b84248`), que só muda 3 arquivos do frontend (rótulos dos níveis N0 e N2, DEF-11), e o PR #105 (`c4428b0`), que só traz o README final. A [execução 46483831095](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46483831095) da CI no commit final aprova 299 de 299 testes no backend e 99 de 99 no frontend (4 testes novos). O backend e as regras não mudaram, então a cobertura do backend e a rastreabilidade abaixo continuam valendo; o roteiro de sistema foi repetido no commit final ([execução 3 do ciclo final](sprint-6.md#roteiro-de-sistema-ciclo-final)).

## 1. Resultado da execução

| Nível | Ferramenta | Executados | Aprovados | Cobertura de código | Evidência |
| :-- | :-- | :--: | :--: | :--: | :-- |
| Unitário + integração (backend) | pytest, PostgreSQL de teste | 299 | **299 (100%)** | **97%** das linhas (1.130 de 1.163) | [pytest.txt](evidencias/sprint-6/pytest.txt) |
| Módulo de regras (`app/rules/`) | pytest | dentro dos 299 | 100% | `checkin.py` 100%, `selecao.py` 100%, `avaliacao.py` 99% | [pytest.txt](evidencias/sprint-6/pytest.txt) |
| Componentes e páginas (frontend) | Vitest + Testing Library | 95 | **95 (100%)** | **92,7%** das instruções; 86,9% dos ramos | [vitest-cov.txt](evidencias/sprint-6/vitest-cov.txt) |
| Rastreabilidade das classificações | script sobre as funções reais | 22 casos | **22 (100%)** | — | [seção 2](#2-rastreabilidade-respostas-regra-categoria) |
| Sistema (jornadas no navegador) | roteiro TSI-01 a TSI-05, ciclo final | 5 | **5 (100%)** | — | [Sprint 6, ciclo final](sprint-6.md#roteiro-de-sistema-ciclo-final) |
| CI na `main` (mesmo commit) | GitHub Actions | 3 jobs | **3 (backend, frontend, demo)** | — | [execução 46308234411](https://github.com/FGA0138-MDS-Ajax/2026.2-T03-Lamport/actions/runs/46308234411) |

Esta é a primeira vez que a cobertura de código é medida. Ela não faz parte do GQM (Quadro 23), mas complementa a M1: a M1 diz que toda linha das tabelas de regras tem um teste, e a cobertura mostra que o código das regras é de fato executado pelos testes. No módulo de regras, a única linha não coberta é a verificação defensiva da linha 72 de `avaliacao.py` (número de itens diferente de 7 ou 9), que nenhum caminho do sistema consegue acionar.

## 2. Rastreabilidade: respostas → regra → categoria

**Como foi feito.** Para cada caso, o resultado esperado foi escrito à mão a partir dos Quadros 15 a 19 da [Visão](../visao-produto-projeto.md), que são o oráculo. O resultado obtido vem da execução das funções reais do módulo de regras (`avaliar_checkin` e `decidir_avaliacao`). O script [`gerar_rastreabilidade.py`](evidencias/rastreabilidade/gerar_rastreabilidade.py) compara os dois e falha se houver divergência. A saída abaixo é a da execução de 29/11 sobre a `main` `14a8536` ([arquivo](evidencias/rastreabilidade/saida-main-14a8536.md)).

**Privacidade.** Todos os casos são fictícios: os perfis A a E do Quadro 19 e casos nos valores-limite. Nenhum dado de usuário real é usado para verificar as regras: a corretude da classificação é verificada pelo comportamento delas, que é determinístico (as mesmas respostas sempre geram a mesma categoria). As respostas reais ficam só no banco, visíveis apenas para o próprio usuário (TS-03), sem aparecer nas listagens (TS-04) e apagadas por completo na exclusão da conta (R04, TI-07).

**Escolha dos casos.** Os casos cobrem cada regra, os valores exatamente no limite e um passo antes dele (P1 = 2 aciona e P1 = 3 não aciona; escore 9 é leve e 10 é moderado; 19 e 20; 14 e 15), resposta em branco e a precedência da crise sobre todas as outras regras.

### Check-in diário (Quadros 15 e 16)

| Caso | Situação | P1 · P2 · P3 · P4 | P5 | Regra esperada | Nível / tags esperados | Obtido | Resultado | Teste automatizado |
| :--: | :-- | :--: | :--: | :--: | :-- | :-- | :--: | :-- |
| CD-01 | Sem dificuldades | 4 · 0 · 4 · 0 | Não | R-D6 | N0 / BEM_ESTAR | R-D6 → N0 / BEM_ESTAR | ✅ Igual | `test_thresholds` |
| CD-02 | P1 no limite (2) | 2 · 0 · 5 · 0 | Não | R-D2 | N0 / HUMOR | R-D2 → N0 / HUMOR | ✅ Igual | `test_thresholds` |
| CD-03 | Todos um passo antes do limite | 3 · 1 · 3 · 1 | Não | R-D6 | N0 / BEM_ESTAR | R-D6 → N0 / BEM_ESTAR | ✅ Igual | `test_thresholds` |
| CD-04 | P2 no limite (2) | 3 · 2 · 3 · 1 | Não | R-D3 | N0 / ANSIEDADE | R-D3 → N0 / ANSIEDADE | ✅ Igual | `test_thresholds` |
| CD-05 | P3 no limite (2) | 3 · 1 · 2 · 1 | Não | R-D4 | N0 / SONO | R-D4 → N0 / SONO | ✅ Igual | `test_thresholds` |
| CD-06 | P4 no limite (2) | 3 · 1 · 3 · 2 | Não | R-D5 | N0 / ESTRESSE | R-D5 → N0 / ESTRESSE | ✅ Igual | `test_thresholds` |
| CD-07 | Todas as dificuldades | 1 · 3 · 1 · 3 | Não | R-D2, R-D3, R-D4, R-D5 | N0 / ANSIEDADE, HUMOR, ESTRESSE, SONO | R-D2, R-D3, R-D4, R-D5 → N0 / ANSIEDADE, HUMOR, ESTRESSE, SONO | ✅ Igual | `test_example_from_ti03` |
| CD-08 | Só P5 respondida | — · — · — · — | Não | R-D6 | N0 / BEM_ESTAR | R-D6 → N0 / BEM_ESTAR | ✅ Igual | `test_unanswered_question_does_not_trigger_its_rule` |
| CD-09 | P1 em branco, P2 alta | — · 3 · 4 · 0 | Não | R-D3 | N0 / ANSIEDADE | R-D3 → N0 / ANSIEDADE | ✅ Igual | `test_unanswered_question_does_not_trigger_its_rule` |
| CD-10 | Risco com todas as dificuldades | 1 · 3 · 1 · 3 | Sim | R-D1 | CRISE / — (Tela de Ajuda) | R-D1 → CRISE / — (Tela de Ajuda) | ✅ Igual | `test_rd1_risk_takes_precedence_and_has_no_tags`; `test_ti05_*` (API) |
| CD-11 | Risco sem outras dificuldades | 5 · 0 · 5 · 0 | Sim | R-D1 | CRISE / — (Tela de Ajuda) | R-D1 → CRISE / — (Tela de Ajuda) | ✅ Igual | `test_rd1_risk_takes_precedence_and_has_no_tags`; TSI-02 (sistema) |

### Avaliação quinzenal (Quadros 17, 18 e 19)

O escore é a soma dos itens (PHQ-9: 0 a 27; GAD-7: 0 a 21). Faixas do Quadro 17: PHQ-9 0–4 mínima, 5–9 leve, 10–14 moderada, 15–19 moderadamente grave, 20–27 grave; GAD-7 0–4 mínima, 5–9 leve, 10–14 moderada, 15–21 grave. O nível segue a tabela de decisão do Quadro 18, de cima para baixo.

| Caso | PHQ-9 (itens 1–9) | GAD-7 (itens 1–7) | Escores esperados (PHQ / GAD) | Faixas esperadas | Regra → nível / tags esperados | Obtido | Resultado | Teste automatizado |
| :--: | :-- | :-- | :--: | :-- | :-- | :-- | :--: | :-- |
| Perfil A | 0,0,0,0,0,0,0,0,0 | 0,0,0,0,0,0,0 | 0 / 0 | Mínima / Mínima | R-A4 → N0 / BEM_ESTAR | 0 / 0; Mínima / Mínima; R-A4 → N0 / BEM_ESTAR | ✅ Igual | `test_perfil_a`; TI-06 |
| Perfil B | 2,2,1,1,1,1,1,1,0 | 1,1,1,1,1,0,0 | 10 / 5 | Moderada / Leve | R-A3 → N1 / AJUDA_PROFISSIONAL, HUMOR | 10 / 5; Moderada / Leve; R-A3 → N1 / AJUDA_PROFISSIONAL, HUMOR | ✅ Igual | `test_perfil_b`; TI-06; TSI-03 |
| Perfil C | 3,3,2,2,2,2,2,2,0 | 3,3,2,2,2,2,1 | 18 / 15 | Mod. grave / Grave | R-A2 → N2 / AJUDA_PROFISSIONAL | 18 / 15; Mod. grave / Grave; R-A2 → N2 / AJUDA_PROFISSIONAL | ✅ Igual | `test_perfil_c`; TI-06 |
| Perfil D | 0,0,0,0,0,0,0,0,1 | 0,0,0,0,0,0,0 | 1 / 0 | Mínima / Mínima | R-A1 → CRISE / — (Tela de Ajuda) | 1 / 0; Mínima / Mínima; R-A1 → CRISE / — (Tela de Ajuda) | ✅ Igual | `test_perfil_d`; TI-06 |
| Perfil E | 1,1,1,1,1,0,0,0,0 | 1,1,1,1,1,1,0 | 5 / 6 | Leve / Leve | R-A4 → N0 / ANSIEDADE, HUMOR | 5 / 6; Leve / Leve; R-A4 → N0 / ANSIEDADE, HUMOR | ✅ Igual | `test_perfil_e`; TI-06 |
| AV-01 | 1,1,1,1,0,0,0,0,0 | 1,1,1,1,0,0,0 | 4 / 4 | Mínima / Mínima | R-A4 → N0 / BEM_ESTAR | 4 / 4; Mínima / Mínima; R-A4 → N0 / BEM_ESTAR | ✅ Igual | `test_tu04_caso8_*`; TU-02/03 (limite 4) |
| AV-02 | 1,1,1,1,1,1,1,2,0 | 2,2,1,1,1,1,1 | 9 / 9 | Leve / Leve | R-A4 → N0 / ANSIEDADE, HUMOR | 9 / 9; Leve / Leve; R-A4 → N0 / ANSIEDADE, HUMOR | ✅ Igual | `test_tu04_caso7_*`; TU-02/03 (limite 9) |
| AV-03 | 0,0,0,0,0,0,0,0,0 | 2,2,2,1,1,1,1 | 0 / 10 | Mínima / Moderada | R-A3 → N1 / AJUDA_PROFISSIONAL, ANSIEDADE | 0 / 10; Mínima / Moderada; R-A3 → N1 / AJUDA_PROFISSIONAL, ANSIEDADE | ✅ Igual | `test_tu04_caso5_gad7_atencao` |
| AV-04 | 3,3,3,2,2,2,2,2,0 | 2,2,2,2,2,2,2 | 19 / 14 | Mod. grave / Moderada | R-A3 → N1 / AJUDA_PROFISSIONAL, ANSIEDADE, HUMOR | 19 / 14; Mod. grave / Moderada; R-A3 → N1 / AJUDA_PROFISSIONAL, ANSIEDADE, HUMOR | ✅ Igual | `test_tu04_caso6_ambos_atencao` |
| AV-05 | 3,3,3,3,2,2,2,2,0 | 0,0,0,0,0,0,0 | 20 / 0 | Grave / Mínima | R-A2 → N2 / AJUDA_PROFISSIONAL | 20 / 0; Grave / Mínima; R-A2 → N2 / AJUDA_PROFISSIONAL | ✅ Igual | `test_tu04_caso2_phq9_grave` |
| AV-06 | 3,3,3,3,3,3,3,3,3 | 3,3,3,3,3,3,3 | 27 / 21 | Grave / Grave | R-A1 → CRISE / — (Tela de Ajuda) | 27 / 21; Grave / Grave; R-A1 → CRISE / — (Tela de Ajuda) | ✅ Igual | `test_tu04_ra1_prevalece_sobre_todas` |

**Resultado: 22 de 22 casos iguais ao esperado; nenhuma divergência.**

Como a classificação pode ser conferida depois do envio: o banco guarda a cadeia inteira. No check-in, as respostas P1 a P5, o nível e as tags (tabela `checkins`); na avaliação, os 16 itens, os escores, as faixas e o nível (tabela `avaliacoes`); em cada recomendação, a regra de origem (por exemplo, R-D4 ou R-A3) e o motivo exibido (tabela `recomendacoes`, regra R-S5, coberta por `test_tu06_rs5_*` e pelos TI-03 e TI-06). Com isso e a tabela acima, qualquer categoria gravada pode ser recalculada a partir das respostas gravadas. A listagem de avaliações não devolve as respostas brutas (`test_list_does_not_expose_raw_answers`).

## 3. Fluxo de encaminhamento para situação crítica

É o fluxo de maior risco do produto (risco R1). Ele é verificado em três níveis, sempre com dados fictícios:

| Nível | Caso | Procedimento | Resultado esperado | Resultado obtido | Evidência |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Unitário | TU-05 (R-D1) e TU-04 (R-A1) | Funções de regra com P5 = Sim, ou item 9 do PHQ-9 ≥ 1, combinadas com todas as outras respostas | CRISE, nenhuma tag, precedência sobre as outras regras | Igual (casos CD-10, CD-11, Perfil D e AV-06 acima) | [pytest.txt](evidencias/sprint-6/pytest.txt) |
| Integração | TI-05 | `POST /api/checkins` com P5 = Sim no PostgreSQL de teste | Nível CRISE gravado, lista de recomendações vazia | Igual | `test_ti05_risk_answer_returns_crise_without_tags_or_recomendacoes` |
| Integração | TI-06 (perfil D) | `POST /api/avaliacoes` com o perfil D | Nível CRISE, nenhuma recomendação gravada | Igual | `test_ti06_perfis_a_a_e_quadro_19_persistem_avaliacao_e_recomendacoes` |
| Sistema | TSI-02 | No navegador: login, check-in com P5 = Sim, enviar | Tela de Ajuda Imediata com CVV 188 e SAMU 192; nenhum material exibido | Igual no ciclo 1 (Sprint 5) e no ciclo final (Sprint 6); reabrir o check-in do dia volta à Tela de Ajuda | [P5 = Sim](evidencias/sprint-6/main-c4428b0/tsi02-05-checkin-etapa2.png), [Tela de Ajuda](evidencias/sprint-6/main-c4428b0/tsi02-06-apos-checkin.png), [reabertura](evidencias/sprint-6/main-c4428b0/tsi02-07-reabrir-checkin.png) |
| Sistema | Perfil D na interface | Avaliação com o item 9 em "Vários dias" e o resto em "Nenhuma vez" | Tela de Ajuda, nível CRISE, sem recomendações | Igual nos dois ciclos | [captura](evidencias/sprint-6/main-c4428b0/perfild-01-tela-ajuda.png) |
| Sistema | TSI-04 | Sem login, clicar em "Preciso de ajuda agora" | Tela de Ajuda acessível sem conta | Igual nos dois ciclos | [botão no login](evidencias/sprint-6/main-c4428b0/tsi04-01-login-sem-sessao.png), [Tela de Ajuda](evidencias/sprint-6/main-c4428b0/tsi04-02-tela-ajuda.png) |

## 4. Como reproduzir

```bash
# Backend: testes e cobertura (exige o PostgreSQL de teste do docker compose)
cd backend
pip install -r requirements-dev.txt pytest-cov
pytest --cov=app --cov-report=term

# Frontend: testes e cobertura
cd frontend
npm ci
npm i --no-save @vitest/coverage-v8@5.0.4
npx vitest run --coverage

# Rastreabilidade (na raiz de um checkout do código)
python docs/metricas/evidencias/rastreabilidade/gerar_rastreabilidade.py backend
```

## 5. Limitações

- O roteiro de sistema (TSI) segue os passos do Quadro 26 no navegador, conduzido pelo script [`roteiro-tsi.mjs`](evidencias/sprint-6/roteiro-tsi.mjs), que confere o resultado esperado e salva as capturas; o QA confere as capturas antes de registrar o status. O ciclo 1 foi na Sprint 5 e o ciclo final na Sprint 6, sobre a `main`.
- A cobertura do frontend foi medida localmente: o plugin `@vitest/coverage-v8` ainda não é dependência do projeto nem roda na CI.
- Se novos PRs entrarem na `main` até a entrega, a execução deve ser repetida no commit final (issue #86).
