import type { ReactNode, RefObject } from 'react'

/**
 * Peças do questionário em cartões (uma pergunta por vez), usadas pelo check-in diário e
 * pela avaliação quinzenal.
 */

export interface WizardDot {
  key: string
  label: string
  done: boolean
  missing?: boolean
  /** Primeiro item de um novo bloco (por exemplo, o GAD-7 depois do PHQ-9). */
  sectionStart?: boolean
}

interface WizardProgressProps {
  titulo: string
  respondidas: number
  total: number
  dots: readonly WizardDot[]
  atual: number
  onIr: (passo: number) => void
}

/** Contagem, barra de progresso e bolinhas clicáveis para pular entre as perguntas. */
export function WizardProgress({
  titulo,
  respondidas,
  total,
  dots,
  atual,
  onIr,
}: WizardProgressProps) {
  return (
    <div className="wizard-progress">
      <div className="progress-info">
        <span>{titulo}</span>
        <span>
          {respondidas} de {total} respondidas
        </span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label="Perguntas respondidas"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={respondidas}
      >
        <div className="progress-fill" style={{ width: `${(respondidas / total) * 100}%` }} />
      </div>
      <ol className="wizard-dots" aria-label="Ir para uma pergunta">
        {dots.map((dot, i) => (
          <li key={dot.key}>
            <button
              type="button"
              className={[
                'wizard-dot',
                dot.done && 'is-done',
                dot.missing && 'is-missing',
                dot.sectionStart && 'is-section-start',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-label={dot.label}
              aria-current={i === atual ? 'step' : undefined}
              onClick={() => onIr(i)}
            />
          </li>
        ))}
      </ol>
    </div>
  )
}

interface WizardCardProps {
  passo: number
  direcao: 'frente' | 'tras'
  cartaoRef: RefObject<HTMLDivElement | null>
  children: ReactNode
}

/** Área do cartão; a chave pelo passo reinicia a animação de entrada. */
export function WizardCard({ passo, direcao, cartaoRef, children }: WizardCardProps) {
  return (
    <div className="wizard-stage">
      <div
        key={passo}
        ref={cartaoRef}
        tabIndex={-1}
        className={`wizard-card wizard-card-${direcao}`}
      >
        {children}
      </div>
    </div>
  )
}

export interface Opcao<T> {
  readonly value: T
  readonly label: string
}

interface PerguntaOpcoesProps<T> {
  id: string
  legenda: ReactNode
  opcoes: readonly Opcao<T>[]
  valor: T | undefined
  invalido?: boolean
  onResponder: (valor: T) => void
  onPonteiro: () => void
  children?: ReactNode
}

/** Pergunta com as opções em botões grandes (radios por baixo). */
export function PerguntaOpcoes<T extends string | number | boolean>({
  id,
  legenda,
  opcoes,
  valor,
  invalido = false,
  onResponder,
  onPonteiro,
  children,
}: PerguntaOpcoesProps<T>) {
  return (
    <fieldset
      id={id}
      className="avaliacao-item"
      aria-invalid={invalido || undefined}
      aria-describedby={invalido ? `${id}-erro` : undefined}
    >
      <legend>{legenda}</legend>
      <div className="opcoes">
        {opcoes.map((opcao) => (
          <label key={String(opcao.value)} className="opcao" onPointerDown={onPonteiro}>
            <input
              type="radio"
              name={id}
              value={String(opcao.value)}
              checked={valor === opcao.value}
              onChange={() => onResponder(opcao.value)}
            />
            <span>{opcao.label}</span>
          </label>
        ))}
      </div>
      {invalido && (
        <p id={`${id}-erro`} className="field-error">
          <span aria-hidden="true">⚠ </span>
          Responda esta pergunta.
        </p>
      )}
      {children}
    </fieldset>
  )
}
