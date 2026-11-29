import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { CHECKIN_QUESTIONS, type CheckinQuestion } from '../constants/checkin'
import { checkinsApi, type CheckinResultado, type CreateCheckinData } from '../api/checkins'
import { ApiError, describeError } from '../api/client'
import type { Recomendacao } from '../api/recomendacoes'
import { AJUDA_PATH } from '../constants/ajuda'
import { ConteudosDoDia } from '../components/ConteudosDoDia'
import { LoadingState } from '../components/LoadingState'

/** `null` é "Prefiro não responder" (decisão D3); ausente é nenhuma opção marcada. */
type AnswerValue = number | boolean | null
type Option = { readonly value: number | boolean; readonly label: string }

const getOptions = (q: CheckinQuestion) => q.options as readonly Option[]

const PREFIRO_NAO_RESPONDER = 'Prefiro não responder'

// Etapa 1: P1 a P4, opcionais. Etapa 2: P5, obrigatória (vocabulário do check-in, seção 6).
const PERGUNTAS_ETAPA_1 = CHECKIN_QUESTIONS.filter((q) => !q.required)
const P5 = CHECKIN_QUESTIONS.find((q) => q.required)!

// Textos do Quadro 13 do vocabulário do check-in.
const ERROS_POR_STATUS: Record<number, string> = {
  0: 'Não foi possível enviar seu check-in. Suas respostas foram mantidas: verifique sua conexão e tente novamente.',
  401: 'Sua sessão expirou. Entre novamente para fazer o check-in.',
  422: 'Não foi possível registrar suas respostas. Revise-as e tente novamente.',
}

interface Resultado {
  recomendacoes: Recomendacao[]
  acabouDeRegistrar: boolean
}

interface IndicadorEtapaProps {
  etapa: 1 | 2
}

function IndicadorEtapa({ etapa }: IndicadorEtapaProps) {
  return (
    <div className="etapa-indicador">
      <p>Etapa {etapa} de 2</p>
      <div className="etapa-barras" aria-hidden="true">
        <span className="is-done" />
        <span className={etapa === 2 ? 'is-done' : ''} />
      </div>
    </div>
  )
}

export function DailyCheckin() {
  const { user, token } = useAuth()
  const navigate = useNavigate()
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({})
  const [etapa, setEtapa] = useState<1 | 2>(1)
  const [tentouConcluir, setTentouConcluir] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [checkingToday, setCheckingToday] = useState(true)
  const [resultado, setResultado] = useState<Resultado | null>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  // Ao abrir a tela e ao mudar de etapa, o foco vai para o título da etapa (seção 6.8).
  useEffect(() => {
    titleRef.current?.focus()
  }, [etapa, checkingToday])

  // Resultado já registrado do dia (Arquitetura, Figura 3; vocabulário, Quadro 7):
  // nível crise abre a Tela de Ajuda; os demais mostram os materiais gravados.
  function showResult(checkin: CheckinResultado, acabouDeRegistrar: boolean) {
    if (checkin.nivel === 'crise') {
      navigate(AJUDA_PATH, { replace: !acabouDeRegistrar })
      return
    }
    setResultado({ recomendacoes: checkin.recomendacoes, acabouDeRegistrar })
  }

  useEffect(() => {
    if (!token) return
    let cancelled = false
    checkinsApi
      .getTodayCheckin(token)
      .then((today) => {
        // null: ainda não há check-in hoje, então o formulário é exibido.
        if (cancelled || !today) return
        if (today.nivel === 'crise') navigate(AJUDA_PATH, { replace: true })
        else setResultado({ recomendacoes: today.recomendacoes, acabouDeRegistrar: false })
      })
      .catch((err) => {
        console.error('Erro ao verificar o check-in de hoje:', err)
      })
      .finally(() => {
        if (!cancelled) setCheckingToday(false)
      })
    return () => {
      cancelled = true
    }
  }, [token, navigate])

  if (!user) return null
  if (checkingToday) return <LoadingState />
  if (resultado) {
    return (
      <ConteudosDoDia
        recomendacoes={resultado.recomendacoes}
        acabouDeRegistrar={resultado.acabouDeRegistrar}
      />
    )
  }

  function responder(q: CheckinQuestion, value: AnswerValue) {
    setAnswers((prev) => ({ ...prev, [q.id]: value }))
  }

  function continuar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setEtapa(2)
  }

  async function concluir(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitting) return
    setTentouConcluir(true)
    // P5 é obrigatória: sem ela, o check-in não é enviado (Visão, Quadro 15).
    if (typeof answers[P5.id] !== 'boolean') return

    const valor = (id: string) => (answers[id] ?? null) as number | null
    const checkinData: CreateCheckinData = {
      p1: valor('p1'),
      p2: valor('p2'),
      p3: valor('p3'),
      p4: valor('p4'),
      p5: answers[P5.id] as boolean,
    }

    const hasRisk = checkinData.p5 === true
    setSubmitting(true)
    setError(null)
    try {
      const created = await checkinsApi.createCheckin(token as string, checkinData)
      if (hasRisk) navigate(AJUDA_PATH)
      else showResult(created, true)
    } catch (err) {
      // Por segurança, sinal de risco leva à página de ajuda mesmo se o envio falhar (D9).
      if (hasRisk) {
        navigate(AJUDA_PATH)
        return
      }
      // 409: o check-in de hoje já existe; mostra o resultado do dia (vocabulário, Quadro 13).
      if (err instanceof ApiError && err.status === 409) {
        try {
          const hoje = await checkinsApi.getTodayCheckin(token as string)
          if (hoje) {
            showResult(hoje, false)
            return
          }
        } catch {
          // Segue para a mensagem de erro abaixo.
        }
      }
      setError(describeError(err, ERROS_POR_STATUS))
      setSubmitting(false)
    }
  }

  if (etapa === 1) {
    return (
      <section key="etapa-1" className="checkin etapa-volta" aria-labelledby="checkin-title">
        <IndicadorEtapa etapa={1} />
        <h1 id="checkin-title" ref={titleRef} tabIndex={-1}>
          Como você está hoje?
        </h1>
        <p className="muted">
          Escolha a opção que mais combina com o seu dia. As perguntas desta etapa não são
          obrigatórias.
        </p>

        <form onSubmit={continuar} noValidate>
          <div className="checkin-perguntas">
            {PERGUNTAS_ETAPA_1.map((q, index) => (
              <fieldset
                key={q.id}
                className={`card pergunta pergunta-card ${answers[q.id] !== undefined ? 'is-answered' : ''}`}
              >
                <legend className="pergunta-legend">
                  <span className="pergunta-numero" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span>{q.question}</span>
                </legend>
                <div className="opcoes">
                  {getOptions(q).map((opt) => (
                    <label key={String(opt.value)} className="opcao">
                      <input
                        type="radio"
                        name={q.id}
                        checked={answers[q.id] === opt.value}
                        onChange={() => responder(q, opt.value)}
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                  <label className="opcao opcao-neutra">
                    <input
                      type="radio"
                      name={q.id}
                      checked={answers[q.id] === null}
                      onChange={() => responder(q, null)}
                    />
                    <span>{PREFIRO_NAO_RESPONDER}</span>
                  </label>
                </div>
              </fieldset>
            ))}
          </div>

          <div className="checkin-acoes">
            <button type="submit" className="button button-primary">
              Continuar
            </button>
            <Link to="/" className="checkin-cancelar">
              Cancelar
            </Link>
          </div>
        </form>
      </section>
    )
  }

  const p5Invalida = tentouConcluir && typeof answers[P5.id] !== 'boolean'

  return (
    <section key="etapa-2" className="checkin etapa-avanco" aria-labelledby="checkin-title">
      <IndicadorEtapa etapa={2} />
      <h1 id="checkin-title" ref={titleRef} tabIndex={-1}>
        Uma última pergunta
      </h1>
      <p className="muted">
        Fazemos esta pergunta em todo check-in. Se a resposta for “Sim”, mostramos na hora contatos
        de ajuda gratuitos, que funcionam 24 horas.
      </p>

      <form onSubmit={concluir} noValidate>
        <div className="card checkin-card checkin-card-seguranca">
          <fieldset
            className="pergunta"
            aria-invalid={p5Invalida || undefined}
            aria-describedby={p5Invalida ? 'p5-obrigatoria p5-erro' : 'p5-obrigatoria'}
          >
            <legend>{P5.question}</legend>
            <p id="p5-obrigatoria" className="pergunta-obrigatoria">
              Resposta obrigatória.
            </p>
            <div className="opcoes">
              {getOptions(P5).map((opt) => (
                <label key={String(opt.value)} className="opcao">
                  <input
                    type="radio"
                    name={P5.id}
                    checked={answers[P5.id] === opt.value}
                    onChange={() => responder(P5, opt.value)}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
            {p5Invalida && (
              <p id="p5-erro" className="field-error">
                <span aria-hidden="true">⚠ </span>
                Responda esta pergunta para concluir o check-in.
              </p>
            )}
          </fieldset>

          <p className="checkin-aviso">
            O Sintoniza não acompanha suas respostas em tempo real e não avisa ninguém.
          </p>
        </div>

        {error && (
          <p role="alert" className="alert alert-error">
            {error}
          </p>
        )}

        <div className="checkin-acoes">
          <button type="submit" className="button button-primary" disabled={submitting}>
            {submitting ? 'Enviando…' : 'Concluir check-in'}
          </button>
          <button
            type="button"
            className="button button-outline"
            onClick={() => setEtapa(1)}
            disabled={submitting}
          >
            Voltar
          </button>
        </div>
      </form>
    </section>
  )
}
