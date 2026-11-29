import { useEffect, useLayoutEffect, useRef, useState, type ComponentType } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { BotaoAjuda } from './BotaoAjuda'
import {
  IconAvaliacao,
  IconCheckin,
  IconHistorico,
  IconHome,
  IconLogout,
  IconShield,
} from './Icons'

interface NavItem {
  to: string
  label: string
  end?: boolean
  Icon: ComponentType
}

const NAV_ITEMS: readonly NavItem[] = [
  { to: '/', label: 'Início', end: true, Icon: IconHome },
  { to: '/dailycheckin', label: 'Check-in', Icon: IconCheckin },
  { to: '/avaliacoes/nova', label: 'Avaliação', Icon: IconAvaliacao },
  { to: '/historico', label: 'Histórico', Icon: IconHistorico },
]

/** Posiciona o indicador deslizante sob o link ativo da navegação do cabeçalho. */
function useActiveIndicator(pathname: string) {
  const navRef = useRef<HTMLElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const nav = navRef.current
    const indicator = indicatorRef.current
    if (!nav || !indicator) return

    function place() {
      const active = nav!.querySelector<HTMLElement>('a.active')
      if (!active) {
        indicator!.style.opacity = '0'
        return
      }
      indicator!.style.opacity = '1'
      indicator!.style.width = `${active.offsetWidth}px`
      indicator!.style.transform = `translateX(${active.offsetLeft}px)`
    }

    place()
    window.addEventListener('resize', place)
    // A fonte web muda a largura dos links depois do primeiro desenho.
    document.fonts?.ready.then(place).catch(() => {})
    return () => window.removeEventListener('resize', place)
  }, [pathname])

  return { navRef, indicatorRef }
}

export function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [leaving, setLeaving] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const { navRef, indicatorRef } = useActiveIndicator(location.pathname)

  // Sombra no cabeçalho fixo assim que a página rola.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cada página nova começa do topo.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [location.pathname])

  // O menu da conta fecha com Esc ou com um clique fora dele.
  useEffect(() => {
    if (!menuOpen) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    function onPointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  async function handleLogout() {
    setMenuOpen(false)
    setLeaving(true)

    await logout()

    setLeaving(false)
    navigate('/login', { replace: true })
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  const initial = user?.email.charAt(0).toUpperCase()

  return (
    <div className={`app ${user ? 'has-tabbar' : ''}`}>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className={`app-header ${scrolled ? 'is-scrolled' : ''}`}>
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          Sintoniza
        </Link>

        {user && (
          <nav ref={navRef} className="header-navigation" aria-label="Navegação principal">
            <span ref={indicatorRef} className="nav-indicator" aria-hidden="true" />
            {NAV_ITEMS.map(({ to, label, end, Icon }) => (
              <NavLink key={to} to={to} end={end}>
                <Icon />
                {label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="header-actions">
          {/* Fora do bloco de sessão: o botão aparece com ou sem login (R11). */}
          <BotaoAjuda onClick={closeMenu} />

          {user && (
            <div className="header-session" ref={menuRef}>
              <span className="header-user" title={user.email}>
                <span className="avatar" aria-hidden="true">
                  {initial}
                </span>
                <span className="header-email">{user.email}</span>
              </span>

              <button
                type="button"
                className="button button-ghost desktop-logout"
                onClick={handleLogout}
                disabled={leaving}
              >
                <IconLogout width={18} height={18} />
                {leaving ? 'Saindo…' : 'Sair'}
              </button>

              <button
                type="button"
                className="menu-toggle"
                aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span />
                <span />
                <span />
              </button>

              <div
                id="mobile-navigation"
                className={`mobile-navigation ${menuOpen ? 'is-open' : ''}`}
                aria-label="Menu da conta"
                role="region"
                aria-hidden={!menuOpen}
                inert={!menuOpen}
              >
                <div className="mobile-menu-user">
                  <span className="avatar avatar-lg" aria-hidden="true">
                    {initial}
                  </span>
                  <span className="mobile-menu-email">{user.email}</span>
                </div>

                <Link to="/privacidade" className="mobile-menu-link" onClick={closeMenu}>
                  <IconShield width={18} height={18} />
                  Termos e privacidade
                </Link>

                <button
                  type="button"
                  className="mobile-menu-logout"
                  onClick={handleLogout}
                  disabled={leaving}
                >
                  <IconLogout width={18} height={18} />
                  {leaving ? 'Saindo…' : 'Sair da conta'}
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <main id="conteudo" className="app-main" tabIndex={-1}>
        {/* A chave reinicia a animação de entrada a cada troca de página. */}
        <div key={location.pathname} className="page-enter">
          <Outlet />
        </div>
      </main>

      <footer className="app-footer">
        <Link to="/privacidade">Termos de uso e privacidade</Link>
      </footer>

      {user && (
        <nav className="tabbar" aria-label="Navegação inferior">
          {NAV_ITEMS.map(({ to, label, end, Icon }) => (
            <NavLink key={to} to={to} end={end} className="tabbar-item" onClick={closeMenu}>
              <span className="tabbar-icon">
                <Icon />
              </span>
              <span className="tabbar-label">{label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  )
}
