import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { checkinsApi } from '../api/checkins'
import { ExcluirConta } from '../components/ExcluirConta'
import { IconArrowRight, IconAvaliacao, IconCheckin, IconHistorico } from '../components/Icons'

const todayFormatter = new Intl.DateTimeFormat('pt-BR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

function saudacao(date: Date) {
  const hour = date.getHours()
  if (hour < 12) return 'Bom dia'
  if (hour < 18) return 'Boa tarde'
  return 'Boa noite'
}

type EstadoCheckin = 'carregando' | 'pendente' | 'feito'

/** Cartão "Check-in de hoje" (vocabulário do check-in, Quadro 7; protótipo M-01a e M-01b). */
function CheckinDeHoje() {
  const { token } = useAuth()
  const navigate = useNavigate()
  const [estado, setEstado] = useState<EstadoCheckin>('carregando')

  useEffect(() => {
    if (!token) return
    let cancelled = false
    checkinsApi
      .getTodayCheckin(token)
      .then((hoje) => {
        if (!cancelled) setEstado(hoje ? 'feito' : 'pendente')
      })
      .catch(() => {
        // Em caso de falha, o botão "Fazer check-in" continua disponível;
        // se o check-in já existir, a tela do check-in mostra o resultado do dia.
        if (!cancelled) setEstado('pendente')
      })
    return () => {
      cancelled = true
    }
  }, [token])

  return (
    <section
      className="card home-card home-card-destaque"
      aria-labelledby="home-checkin-title"
      aria-busy={estado === 'carregando'}
    >
      <div className="home-card-header">
        <span className="home-card-icon">
          <IconCheckin />
        </span>
        <h2 id="home-checkin-title">Check-in de hoje</h2>
        {estado === 'feito' && <span className="home-selo">Feito</span>}
      </div>

      {estado === 'carregando' && (
        <p className="home-carregando" role="status">
          <span className="spinner" aria-hidden="true" />
          Carregando…
        </p>
      )}

      {estado === 'pendente' && (
        <>
          <p className="muted">
            Conte como você está hoje. Leva menos de um minuto e ajuda a escolher conteúdos de
            autocuidado para você.
          </p>
          <button
            type="button"
            className="button button-primary home-botao"
            onClick={() => navigate('/dailycheckin')}
          >
            Fazer check-in
          </button>
        </>
      )}

      {estado === 'feito' && (
        <>
          <p className="alert alert-success home-feito">
            Você já fez o check-in de hoje. Um novo check-in fica disponível amanhã.
          </p>
          <button
            type="button"
            className="button button-outline home-botao"
            onClick={() => navigate('/dailycheckin')}
          >
            Ver check-in de hoje
          </button>
        </>
      )}
    </section>
  )
}

export function HomePage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  if (!user) return null

  const now = new Date()

  return (
    <div className="home">
      <section className="home-hero" aria-labelledby="home-title">
        <p className="home-date">{todayFormatter.format(now)}</p>
        <h1 id="home-title">Olá!</h1>
        <p className="home-greeting">{saudacao(now)}. Que bom ter você aqui.</p>
      </section>

      <CheckinDeHoje />

      <section className="card home-card home-card-violet" aria-labelledby="home-avaliacao-title">
        <div className="home-card-header">
          <span className="home-card-icon">
            <IconAvaliacao />
          </span>
          <h2 id="home-avaliacao-title">Avaliação quinzenal</h2>
        </div>
        <p className="muted">
          São 16 perguntas sobre as últimas duas semanas. Todas são obrigatórias.
        </p>
        <button
          type="button"
          className="button button-outline home-botao"
          onClick={() => navigate('/avaliacoes/nova')}
        >
          Abrir avaliação quinzenal
        </button>
      </section>

      <section className="card home-card home-card-amber" aria-labelledby="home-historico-title">
        <div className="home-card-header">
          <span className="home-card-icon">
            <IconHistorico />
          </span>
          <h2 id="home-historico-title">Histórico</h2>
        </div>
        <p className="muted">Seus últimos 30 check-ins.</p>
        <Link to="/historico" className="home-link">
          Ver histórico
          <IconArrowRight width={16} height={16} />
        </Link>
      </section>

      <section className="card home-card home-card-conta">
        <p className="muted home-conta">
          Conectado como <strong>{user.email}</strong>.
        </p>
        <ExcluirConta />
      </section>
    </div>
  )
}
