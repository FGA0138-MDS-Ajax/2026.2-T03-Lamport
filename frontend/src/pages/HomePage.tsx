import { useId, type ComponentType } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { ExcluirConta } from '../components/ExcluirConta'
import { IconArrowRight, IconAvaliacao, IconCheckin, IconHistorico } from '../components/Icons'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' })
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

interface ActionCardProps {
  to: string
  title: string
  description: string
  meta: string
  Icon: ComponentType
  tone: 'primary' | 'violet' | 'amber'
}

/** Cartão clicável de atalho. O nome acessível é só o título; a descrição vem à parte. */
function ActionCard({ to, title, description, meta, Icon, tone }: ActionCardProps) {
  const navigate = useNavigate()
  const id = useId()

  return (
    <button
      type="button"
      className={`action-card action-card-${tone}`}
      onClick={() => navigate(to)}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-desc`}
    >
      <span className="action-card-icon">
        <Icon />
      </span>
      <span className="action-card-body">
        <span id={`${id}-title`} className="action-card-title">
          {title}
        </span>
        <span id={`${id}-desc`} className="action-card-desc">
          {description}
        </span>
        <span className="action-card-meta">{meta}</span>
      </span>
      <span className="action-card-arrow">
        <IconArrowRight width={18} height={18} />
      </span>
    </button>
  )
}

export function HomePage() {
  const { user } = useAuth()

  if (!user) return null

  const now = new Date()

  return (
    <div className="home">
      <section className="home-hero" aria-labelledby="home-title">
        <p className="home-date">{todayFormatter.format(now)}</p>
        <h1 id="home-title">Olá!</h1>
        <p className="home-greeting">{saudacao(now)}. Como você quer cuidar de si hoje?</p>
        <p className="home-account">
          Conectado como <strong>{user.email}</strong> · conta criada em{' '}
          {dateFormatter.format(new Date(user.criado_em))}.
        </p>
      </section>

      <section className="home-acoes" aria-label="Atalhos">
        <ActionCard
          to="/dailycheckin"
          title="Check-in Diário"
          description="Cinco perguntas rápidas sobre humor, ansiedade e sono."
          meta="Cerca de 1 minuto"
          Icon={IconCheckin}
          tone="primary"
        />
        <ActionCard
          to="/avaliacoes/nova"
          title="Avaliação quinzenal"
          description="Questionários PHQ-9 e GAD-7 sobre as últimas duas semanas."
          meta="16 perguntas · a cada 2 semanas"
          Icon={IconAvaliacao}
          tone="violet"
        />
        <ActionCard
          to="/historico"
          title="Ver meu histórico"
          description="Seus check-ins e avaliações anteriores, em ordem."
          meta="Acompanhe sua evolução"
          Icon={IconHistorico}
          tone="amber"
        />
      </section>

      <section className="card home-account-card" aria-labelledby="home-account-title">
        <div>
          <h2 id="home-account-title">Sua conta</h2>
          <p className="muted">Você pode apagar a conta e todos os seus dados quando quiser.</p>
        </div>
        <ExcluirConta />
      </section>
    </div>
  )
}
