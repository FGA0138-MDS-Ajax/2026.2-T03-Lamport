import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { avaliacoesApi } from '../api/avaliacoes'
import { describeError } from '../api/client'
import { AJUDA_PATH } from '../constants/ajuda'
import {
  INSTRUMENTOS,
  OPCOES_FREQUENCIA,
  PHQ9_ITEM_RISCO,
  type Instrumento,
} from '../constants/questionarioAvaliacao'
import { PerguntaOpcoes, WizardCard, WizardProgress } from '../components/Wizard'
import { useWizard } from '../components/useWizard'

type Respostas = Record<Instrumento['id'], (number | undefined)[]>

interface Pergunta {
  instrumento: Instrumento
  parte: number
  index: number
}

// As 16 perguntas em sequência: primeiro o PHQ-9, depois o GAD-7.
const PERGUNTAS: readonly Pergunta[] = INSTRUMENTOS.flatMap((instrumento, parte) =>
  instrumento.items.map((_, index) => ({ instrumento, parte, index })),
)
const TOTAL = PERGUNTAS.length
/** Passo depois da última pergunta: revisão e envio. */
const REVISAO = TOTAL

const itemId = (instrumento: Instrumento, index: number) => `${instrumento.id}-item-${index + 1}`

// Textos do Quadro 12 do vocabulário da avaliação (#52).
const ERROS_POR_STATUS: Record<number, string> = {
  0: 'Não foi possível enviar sua avaliação. Suas respostas foram mantidas: verifique sua conexão e tente novamente.',
  401: 'Sua sessão expirou. Entre novamente para responder à avaliação.',
  422: 'Não foi possível registrar suas respostas. Revise-as e tente novamente.',
}

const rotuloOpcao = (valor: number | undefined) =>
  OPCOES_FREQUENCIA.find((opcao) => opcao.value === valor)?.label

/** Avaliação quinzenal com o PHQ-9 e o GAD-7 (Visão, seção 4.5.2; R08 e R10). */
export function AvaliacaoPage() {
  const { token } = useAuth()
  const navigate = useNavigate()
  const [respostas, setRespostas] = useState<Respostas>({ phq9: [], gad7: [] })
  const [tentouConcluir, setTentouConcluir] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { passo, direcao, cartaoRef, irPara, marcarPonteiro, aposResponder } = useWizard(REVISAO)

  const valorDe = ({ instrumento, index }: Pergunta) => respostas[instrumento.id][index]
  const pendentes = PERGUNTAS.filter((pergunta) => valorDe(pergunta) === undefined)

  function responder({ instrumento, index }: Pergunta, valor: number) {
    setRespostas((prev) => {
      const lista = [...prev[instrumento.id]]
      lista[index] = valor
      return { ...prev, [instrumento.id]: lista }
    })
    aposResponder()
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // Enter num cartão de pergunta avança em vez de enviar.
    if (passo !== REVISAO) {
      irPara(passo + 1)
      return
    }
    if (submitting) return
    setTentouConcluir(true)
    // As 16 respostas são obrigatórias (decisão D2): sem elas, nada é enviado.
    if (pendentes.length > 0) return

    const dados = { phq9: respostas.phq9 as number[], gad7: respostas.gad7 as number[] }
    const hasRisk = dados.phq9[PHQ9_ITEM_RISCO] >= 1

    setSubmitting(true)
    setError(null)
    try {
      const resultado = await avaliacoesApi.createAvaliacao(token as string, dados)
      if (hasRisk || resultado.nivel === 'crise') navigate(AJUDA_PATH)
      else navigate('/avaliacoes/resultado', { state: { resultado } })
    } catch (err) {
      // Por segurança, o item 9 diferente de "Nenhuma vez" leva à Tela de Ajuda mesmo se o
      // envio falhar (decisão D3).
      if (hasRisk) {
        navigate(AJUDA_PATH)
        return
      }
      setError(describeError(err, ERROS_POR_STATUS))
      setSubmitting(false)
    }
  }

  const atual = passo < REVISAO ? PERGUNTAS[passo] : null

  return (
    <section className="card avaliacao" aria-labelledby="avaliacao-title">
      <header className="avaliacao-header">
        <div>
          <h1 id="avaliacao-title">Avaliação quinzenal</h1>
          <p className="muted avaliacao-intro">
            16 perguntas sobre as últimas duas semanas, todas obrigatórias. Você pode responder
            quando quiser, mas o recomendado é responder a cada duas semanas, o período a que as
            perguntas se referem.
          </p>
        </div>
        <Link to="/" className="avaliacao-sair">
          Cancelar
        </Link>
      </header>

      <WizardProgress
        titulo={atual ? `Pergunta ${passo + 1} de ${TOTAL}` : 'Revisão'}
        respondidas={TOTAL - pendentes.length}
        total={TOTAL}
        atual={passo}
        onIr={irPara}
        dots={PERGUNTAS.map((pergunta, i) => ({
          key: itemId(pergunta.instrumento, pergunta.index),
          label: `Ir para ${pergunta.instrumento.title}, pergunta ${pergunta.index + 1}`,
          done: valorDe(pergunta) !== undefined,
          missing: tentouConcluir && valorDe(pergunta) === undefined,
          sectionStart: pergunta.index === 0 && i > 0,
        }))}
      />

      <form onSubmit={handleSubmit} noValidate className="wizard-form">
        <WizardCard passo={passo} direcao={direcao} cartaoRef={cartaoRef}>
          {atual ? (
            <section aria-labelledby={`${atual.instrumento.id}-title`}>
              <p className="wizard-parte">
                Parte {atual.parte + 1} de {INSTRUMENTOS.length} ·{' '}
                <span id={`${atual.instrumento.id}-title`}>{atual.instrumento.title}</span>
              </p>
              <p className="wizard-stem">{atual.instrumento.stem}</p>
              <PerguntaOpcoes
                id={itemId(atual.instrumento, atual.index)}
                legenda={`${atual.index + 1}. ${atual.instrumento.items[atual.index]}`}
                opcoes={OPCOES_FREQUENCIA}
                valor={valorDe(atual)}
                invalido={tentouConcluir && valorDe(atual) === undefined}
                onPonteiro={marcarPonteiro}
                onResponder={(valor) => responder(atual, valor)}
              />
            </section>
          ) : (
            <CartaoRevisao
              valorDe={valorDe}
              pendentes={tentouConcluir ? pendentes : []}
              onEditar={irPara}
            />
          )}
        </WizardCard>

        {error && <p role="alert">{error}</p>}

        <div className="wizard-actions">
          <button
            type="button"
            className="button button-secondary"
            onClick={() => irPara(passo - 1)}
            disabled={passo === 0 || submitting}
          >
            ← Voltar
          </button>

          {atual ? (
            <button type="button" className="button button-next" onClick={() => irPara(passo + 1)}>
              {passo === TOTAL - 1 ? 'Revisar respostas' : 'Próxima'} →
            </button>
          ) : (
            <button type="submit" className="button button-next" disabled={submitting}>
              {submitting ? 'Enviando…' : 'Concluir avaliação'}
            </button>
          )}
        </div>
      </form>
    </section>
  )
}

interface CartaoRevisaoProps {
  valorDe: (pergunta: Pergunta) => number | undefined
  pendentes: readonly Pergunta[]
  onEditar: (passo: number) => void
}

function CartaoRevisao({ valorDe, pendentes, onEditar }: CartaoRevisaoProps) {
  return (
    <section aria-labelledby="revisao-title">
      <h2 id="revisao-title">Revise suas respostas</h2>
      <p className="muted">
        Toque numa pergunta para mudar a resposta. O Sintoniza não acompanha suas respostas em tempo
        real e não avisa ninguém.
      </p>

      {pendentes.length > 0 && (
        <div role="alert" className="field-error">
          <p>Responda a todas as perguntas para concluir a avaliação. Faltam:</p>
          <ul className="revisao-pendentes">
            {pendentes.map((pergunta) => (
              <li key={itemId(pergunta.instrumento, pergunta.index)}>
                <button
                  type="button"
                  className="link-button"
                  onClick={() => onEditar(PERGUNTAS.indexOf(pergunta))}
                >
                  {pergunta.instrumento.title}, pergunta {pergunta.index + 1}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ol className="revisao-lista">
        {PERGUNTAS.map((pergunta, i) => {
          const valor = valorDe(pergunta)
          return (
            <li key={itemId(pergunta.instrumento, pergunta.index)}>
              <button
                type="button"
                className={`revisao-item ${valor === undefined ? 'is-missing' : ''}`}
                onClick={() => onEditar(i)}
              >
                <span className="revisao-num">
                  {pergunta.instrumento.title} · {pergunta.index + 1}
                </span>
                <span className="revisao-texto">{pergunta.instrumento.items[pergunta.index]}</span>
                <span className="revisao-valor">{rotuloOpcao(valor) ?? 'Sem resposta'}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
