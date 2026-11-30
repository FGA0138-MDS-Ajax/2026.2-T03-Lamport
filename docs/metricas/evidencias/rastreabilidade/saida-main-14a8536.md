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
| CD-10 | Risco com todas as dificuldades | 1 · 3 · 1 · 3 | Sim | R-D1 | CRISE / — (Tela de Ajuda) | R-D1 → CRISE / — (Tela de Ajuda) | ✅ Igual | `test_rd1_risk_takes_precedence_and_has_no_tags; test_ti05_* (API)` |
| CD-11 | Risco sem outras dificuldades | 5 · 0 · 5 · 0 | Sim | R-D1 | CRISE / — (Tela de Ajuda) | R-D1 → CRISE / — (Tela de Ajuda) | ✅ Igual | `test_rd1_risk_takes_precedence_and_has_no_tags; TSI-02 (sistema)` |

### Avaliação quinzenal (Quadros 17, 18 e 19)

| Caso | PHQ-9 (itens 1–9) | GAD-7 (itens 1–7) | Escores esperados (PHQ / GAD) | Faixas esperadas | Regra → nível / tags esperados | Obtido | Resultado | Teste automatizado |
| :--: | :-- | :-- | :--: | :-- | :-- | :-- | :--: | :-- |
| Perfil A | 0,0,0,0,0,0,0,0,0 | 0,0,0,0,0,0,0 | 0 / 0 | Mínima / Mínima | R-A4 → N0 / BEM_ESTAR | 0 / 0; Mínima / Mínima; R-A4 → N0 / BEM_ESTAR | ✅ Igual | `test_perfil_a; TI-06` |
| Perfil B | 2,2,1,1,1,1,1,1,0 | 1,1,1,1,1,0,0 | 10 / 5 | Moderada / Leve | R-A3 → N1 / AJUDA_PROFISSIONAL, HUMOR | 10 / 5; Moderada / Leve; R-A3 → N1 / AJUDA_PROFISSIONAL, HUMOR | ✅ Igual | `test_perfil_b; TI-06; TSI-03` |
| Perfil C | 3,3,2,2,2,2,2,2,0 | 3,3,2,2,2,2,1 | 18 / 15 | Mod. grave / Grave | R-A2 → N2 / AJUDA_PROFISSIONAL | 18 / 15; Mod. grave / Grave; R-A2 → N2 / AJUDA_PROFISSIONAL | ✅ Igual | `test_perfil_c; TI-06` |
| Perfil D | 0,0,0,0,0,0,0,0,1 | 0,0,0,0,0,0,0 | 1 / 0 | Mínima / Mínima | R-A1 → CRISE / — (Tela de Ajuda) | 1 / 0; Mínima / Mínima; R-A1 → CRISE / — (Tela de Ajuda) | ✅ Igual | `test_perfil_d; TI-06` |
| Perfil E | 1,1,1,1,1,0,0,0,0 | 1,1,1,1,1,1,0 | 5 / 6 | Leve / Leve | R-A4 → N0 / ANSIEDADE, HUMOR | 5 / 6; Leve / Leve; R-A4 → N0 / ANSIEDADE, HUMOR | ✅ Igual | `test_perfil_e; TI-06` |
| AV-01 | 1,1,1,1,0,0,0,0,0 | 1,1,1,1,0,0,0 | 4 / 4 | Mínima / Mínima | R-A4 → N0 / BEM_ESTAR | 4 / 4; Mínima / Mínima; R-A4 → N0 / BEM_ESTAR | ✅ Igual | `test_tu04_caso8_*; test_tu02/03 (limite 4)` |
| AV-02 | 1,1,1,1,1,1,1,2,0 | 2,2,1,1,1,1,1 | 9 / 9 | Leve / Leve | R-A4 → N0 / ANSIEDADE, HUMOR | 9 / 9; Leve / Leve; R-A4 → N0 / ANSIEDADE, HUMOR | ✅ Igual | `test_tu04_caso7_*; test_tu02/03 (limite 9)` |
| AV-03 | 0,0,0,0,0,0,0,0,0 | 2,2,2,1,1,1,1 | 0 / 10 | Mínima / Moderada | R-A3 → N1 / AJUDA_PROFISSIONAL, ANSIEDADE | 0 / 10; Mínima / Moderada; R-A3 → N1 / AJUDA_PROFISSIONAL, ANSIEDADE | ✅ Igual | `test_tu04_caso5_gad7_atencao` |
| AV-04 | 3,3,3,2,2,2,2,2,0 | 2,2,2,2,2,2,2 | 19 / 14 | Mod. grave / Moderada | R-A3 → N1 / AJUDA_PROFISSIONAL, ANSIEDADE, HUMOR | 19 / 14; Mod. grave / Moderada; R-A3 → N1 / AJUDA_PROFISSIONAL, ANSIEDADE, HUMOR | ✅ Igual | `test_tu04_caso6_ambos_atencao` |
| AV-05 | 3,3,3,3,2,2,2,2,0 | 0,0,0,0,0,0,0 | 20 / 0 | Grave / Mínima | R-A2 → N2 / AJUDA_PROFISSIONAL | 20 / 0; Grave / Mínima; R-A2 → N2 / AJUDA_PROFISSIONAL | ✅ Igual | `test_tu04_caso2_phq9_grave` |
| AV-06 | 3,3,3,3,3,3,3,3,3 | 3,3,3,3,3,3,3 | 27 / 21 | Grave / Grave | R-A1 → CRISE / — (Tela de Ajuda) | 27 / 21; Grave / Grave; R-A1 → CRISE / — (Tela de Ajuda) | ✅ Igual | `test_tu04_ra1_prevalece_sobre_todas` |

**Resultado: 22 de 22 casos iguais ao esperado; 0 divergência(s).**
