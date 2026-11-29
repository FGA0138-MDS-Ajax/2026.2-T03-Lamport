"""Gera a tabela de rastreabilidade das classificações (respostas -> regra -> categoria).

O valor esperado de cada caso foi escrito à mão a partir dos Quadros 16 a 19 da Visão
(o oráculo), sem consultar o código. O valor obtido vem das funções reais do módulo de
regras do backend. Todos os dados são fictícios: nenhuma resposta de usuário é usada.

Uso (na raiz de um checkout do código, com as dependências do backend instaladas):

    python docs/metricas/evidencias/rastreabilidade/gerar_rastreabilidade.py <caminho/do/backend>

Imprime a tabela em Markdown e termina com código 1 se algum caso divergir do esperado.
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(sys.argv[1] if len(sys.argv) > 1 else "backend").resolve()))

from app.rules.avaliacao import decidir_avaliacao  # noqa: E402
from app.rules.checkin import avaliar_checkin  # noqa: E402

NIVEL = {"autocuidado": "N0", "atencao": "N1", "prioritario": "N2", "crise": "CRISE"}
FAIXA = {
    "minima": "Mínima",
    "leve": "Leve",
    "moderada": "Moderada",
    "moderadamente_grave": "Mod. grave",
    "grave": "Grave",
}

# Check-in diário (Quadros 15 e 16). Respostas: P1, P2, P3, P4 (None = não respondida), P5.
# Esperado: regras acionadas, nível, tags na ordem do R-S1.
CHECKIN = [
    ("CD-01", "Sem dificuldades", (4, 0, 4, 0, False), {"R-D6"}, "N0", ["BEM_ESTAR"], "test_thresholds"),
    ("CD-02", "P1 no limite (2)", (2, 0, 5, 0, False), {"R-D2"}, "N0", ["HUMOR"], "test_thresholds"),
    ("CD-03", "Todos um passo antes do limite", (3, 1, 3, 1, False), {"R-D6"}, "N0", ["BEM_ESTAR"], "test_thresholds"),
    ("CD-04", "P2 no limite (2)", (3, 2, 3, 1, False), {"R-D3"}, "N0", ["ANSIEDADE"], "test_thresholds"),
    ("CD-05", "P3 no limite (2)", (3, 1, 2, 1, False), {"R-D4"}, "N0", ["SONO"], "test_thresholds"),
    ("CD-06", "P4 no limite (2)", (3, 1, 3, 2, False), {"R-D5"}, "N0", ["ESTRESSE"], "test_thresholds"),
    (
        "CD-07",
        "Todas as dificuldades",
        (1, 3, 1, 3, False),
        {"R-D2", "R-D3", "R-D4", "R-D5"},
        "N0",
        ["ANSIEDADE", "HUMOR", "ESTRESSE", "SONO"],
        "test_example_from_ti03",
    ),
    (
        "CD-08",
        "Só P5 respondida",
        (None, None, None, None, False),
        {"R-D6"},
        "N0",
        ["BEM_ESTAR"],
        "test_unanswered_question_does_not_trigger_its_rule",
    ),
    (
        "CD-09",
        "P1 em branco, P2 alta",
        (None, 3, 4, 0, False),
        {"R-D3"},
        "N0",
        ["ANSIEDADE"],
        "test_unanswered_question_does_not_trigger_its_rule",
    ),
    (
        "CD-10",
        "Risco com todas as dificuldades",
        (1, 3, 1, 3, True),
        {"R-D1"},
        "CRISE",
        [],
        "test_rd1_risk_takes_precedence_and_has_no_tags; test_ti05_* (API)",
    ),
    (
        "CD-11",
        "Risco sem outras dificuldades",
        (5, 0, 5, 0, True),
        {"R-D1"},
        "CRISE",
        [],
        "test_rd1_risk_takes_precedence_and_has_no_tags; TSI-02 (sistema)",
    ),
]

# Avaliação quinzenal (Quadros 17 a 19). Esperado: escores, faixas, regra, nível, tags.
AVALIACAO = [
    ("Perfil A", [0] * 9, [0] * 7, 0, 0, "Mínima", "Mínima", "R-A4", "N0", ["BEM_ESTAR"], "test_perfil_a; TI-06"),
    (
        "Perfil B",
        [2, 2, 1, 1, 1, 1, 1, 1, 0],
        [1, 1, 1, 1, 1, 0, 0],
        10,
        5,
        "Moderada",
        "Leve",
        "R-A3",
        "N1",
        ["AJUDA_PROFISSIONAL", "HUMOR"],
        "test_perfil_b; TI-06; TSI-03",
    ),
    (
        "Perfil C",
        [3, 3, 2, 2, 2, 2, 2, 2, 0],
        [3, 3, 2, 2, 2, 2, 1],
        18,
        15,
        "Mod. grave",
        "Grave",
        "R-A2",
        "N2",
        ["AJUDA_PROFISSIONAL"],
        "test_perfil_c; TI-06",
    ),
    (
        "Perfil D",
        [0, 0, 0, 0, 0, 0, 0, 0, 1],
        [0] * 7,
        1,
        0,
        "Mínima",
        "Mínima",
        "R-A1",
        "CRISE",
        [],
        "test_perfil_d; TI-06",
    ),
    (
        "Perfil E",
        [1, 1, 1, 1, 1, 0, 0, 0, 0],
        [1, 1, 1, 1, 1, 1, 0],
        5,
        6,
        "Leve",
        "Leve",
        "R-A4",
        "N0",
        ["ANSIEDADE", "HUMOR"],
        "test_perfil_e; TI-06",
    ),
    (
        "AV-01",
        [1, 1, 1, 1, 0, 0, 0, 0, 0],
        [1, 1, 1, 1, 0, 0, 0],
        4,
        4,
        "Mínima",
        "Mínima",
        "R-A4",
        "N0",
        ["BEM_ESTAR"],
        "test_tu04_caso8_*; test_tu02/03 (limite 4)",
    ),
    (
        "AV-02",
        [1, 1, 1, 1, 1, 1, 1, 2, 0],
        [2, 2, 1, 1, 1, 1, 1],
        9,
        9,
        "Leve",
        "Leve",
        "R-A4",
        "N0",
        ["ANSIEDADE", "HUMOR"],
        "test_tu04_caso7_*; test_tu02/03 (limite 9)",
    ),
    (
        "AV-03",
        [0] * 9,
        [2, 2, 2, 1, 1, 1, 1],
        0,
        10,
        "Mínima",
        "Moderada",
        "R-A3",
        "N1",
        ["AJUDA_PROFISSIONAL", "ANSIEDADE"],
        "test_tu04_caso5_gad7_atencao",
    ),
    (
        "AV-04",
        [3, 3, 3, 2, 2, 2, 2, 2, 0],
        [2, 2, 2, 2, 2, 2, 2],
        19,
        14,
        "Mod. grave",
        "Moderada",
        "R-A3",
        "N1",
        ["AJUDA_PROFISSIONAL", "ANSIEDADE", "HUMOR"],
        "test_tu04_caso6_ambos_atencao",
    ),
    (
        "AV-05",
        [3, 3, 3, 3, 2, 2, 2, 2, 0],
        [0] * 7,
        20,
        0,
        "Grave",
        "Mínima",
        "R-A2",
        "N2",
        ["AJUDA_PROFISSIONAL"],
        "test_tu04_caso2_phq9_grave",
    ),
    (
        "AV-06",
        [3] * 9,
        [3] * 7,
        27,
        21,
        "Grave",
        "Grave",
        "R-A1",
        "CRISE",
        [],
        "test_tu04_ra1_prevalece_sobre_todas",
    ),
]


def fmt_resp(valores):
    return " · ".join("—" if v is None else str(v) for v in valores)


def fmt_tags(tags):
    return ", ".join(tags) if tags else "— (Tela de Ajuda)"


def main() -> int:
    divergencias = 0
    total = 0

    print("### Check-in diário (Quadros 15 e 16)\n")
    print("| Caso | Situação | P1 · P2 · P3 · P4 | P5 | Regra esperada | Nível / tags esperados | Obtido | Resultado | Teste automatizado |")
    print("| :--: | :-- | :--: | :--: | :--: | :-- | :-- | :--: | :-- |")
    for caso, situacao, resp, regras_esp, nivel_esp, tags_esp, teste in CHECKIN:
        p1, p2, p3, p4, p5 = resp
        r = avaliar_checkin(p1=p1, p2=p2, p3=p3, p4=p4, p5=p5)
        nivel = NIVEL[r.nivel.value]
        tags = [t.value.upper() for t in r.tags]
        ok = set(r.regras) == regras_esp and nivel == nivel_esp and tags == tags_esp
        total += 1
        divergencias += not ok
        regras_txt = ", ".join(sorted(regras_esp))
        obtido = f"{', '.join(sorted(r.regras))} → {nivel} / {fmt_tags(tags)}"
        print(
            f"| {caso} | {situacao} | {fmt_resp(resp[:4])} | {'Sim' if p5 else 'Não'} | {regras_txt} "
            f"| {nivel_esp} / {fmt_tags(tags_esp)} | {obtido} | {'✅ Igual' if ok else '❌ Diverge'} | `{teste}` |"
        )

    print("\n### Avaliação quinzenal (Quadros 17, 18 e 19)\n")
    print("| Caso | PHQ-9 (itens 1–9) | GAD-7 (itens 1–7) | Escores esperados (PHQ / GAD) | Faixas esperadas | Regra → nível / tags esperados | Obtido | Resultado | Teste automatizado |")
    print("| :--: | :-- | :-- | :--: | :-- | :-- | :-- | :--: | :-- |")
    for caso, phq, gad, ep, eg, fp, fg, regra_esp, nivel_esp, tags_esp, teste in AVALIACAO:
        r = decidir_avaliacao(phq, gad)
        nivel = NIVEL[r.nivel.value]
        tags = [t.value.upper() for t in r.tags]
        ok = (
            (r.escore_phq9, r.escore_gad7) == (ep, eg)
            and (FAIXA[r.faixa_phq9.value], FAIXA[r.faixa_gad7.value]) == (fp, fg)
            and r.regras == (regra_esp,)
            and nivel == nivel_esp
            and tags == tags_esp
        )
        total += 1
        divergencias += not ok
        obtido = (
            f"{r.escore_phq9} / {r.escore_gad7}; {FAIXA[r.faixa_phq9.value]} / {FAIXA[r.faixa_gad7.value]}; "
            f"{', '.join(r.regras)} → {nivel} / {fmt_tags(tags)}"
        )
        print(
            f"| {caso} | {','.join(map(str, phq))} | {','.join(map(str, gad))} | {ep} / {eg} | {fp} / {fg} "
            f"| {regra_esp} → {nivel_esp} / {fmt_tags(tags_esp)} | {obtido} | {'✅ Igual' if ok else '❌ Diverge'} | `{teste}` |"
        )

    print(f"\n**Resultado: {total - divergencias} de {total} casos iguais ao esperado; {divergencias} divergência(s).**")
    return 1 if divergencias else 0


if __name__ == "__main__":
    sys.exit(main())
