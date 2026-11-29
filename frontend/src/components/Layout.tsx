import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { BotaoAjuda } from './BotaoAjuda'
import { IconAvaliacao, IconHistorico, IconHome, IconLogout } from './Icons'

// "Avaliação quinzenal" fica entre "Início" e "Histórico" (vocabulário da avaliação, seção 6.1).
const NAV_ITEMS = [
  { to: '/', label: 'Início', end: true, Icon: IconHome },
  { to: '/avaliacoes/nova', label: 'Avaliação quinzenal', end: false, Icon: IconAvaliacao },
  { to: '/historico', label: 'Histórico', end: false, Icon: IconHistorico },
] as const

/** Posiciona o fundo deslizante sob o link ativo da navegação do desktop. */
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
  const headerRef = useRef<HTMLElement>(null)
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

  // O menu fecha com Esc ou com um clique fora dele.
  useEffect(() => {
    if (!menuOpen) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false)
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

  return (
    <div className="app">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header ref={headerRef} className={`app-header ${scrolled ? 'is-scrolled' : ''}`}>
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          Sintoniza
        </Link>

        <div className="header-actions">
          {user && (
            <div className="header-session">
              <nav ref={navRef} className="header-navigation" aria-label="Navegação principal">
                <span ref={indicatorRef} className="nav-indicator" aria-hidden="true" />
                {NAV_ITEMS.map(({ to, label, end, Icon }) => (
                  <NavLink key={to} to={to} end={end}>
                    <Icon width={18} height={18} />
                    {label}
                  </NavLink>
                ))}
              </nav>

              <span className="header-user" title={user.email}>
                <span className="avatar" aria-hidden="true">
                  {user.email.charAt(0).toUpperCase()}
                </span>
                <span className="header-email">{user.email}</span>
              </span>

              <button
                type="button"
                className="button button-outline desktop-logout"
                onClick={handleLogout}
                disabled={leaving}
              >
                <IconLogout width={16} height={16} />
                {leaving ? 'Saindo…' : 'Sair'}
              </button>
            </div>
          )}

          {/* Fora do bloco de sessão: o botão aparece com ou sem login (R11). */}
          <BotaoAjuda onClick={closeMenu} />

          {user && (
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
          )}
        </div>

        {/* Menu do ☰ no mobile (protótipo M-01c): páginas e, abaixo, o e-mail e "Sair". */}
        {user && (
          <div
            id="mobile-navigation"
            className={`mobile-navigation ${menuOpen ? 'is-open' : ''}`}
            aria-hidden={!menuOpen}
            inert={!menuOpen}
          >
            <nav className="mobile-menu-card" aria-label="Navegação móvel">
              {NAV_ITEMS.map(({ to, label, end, Icon }) => (
                <NavLink key={to} to={to} end={end} onClick={closeMenu}>
                  <span className="mobile-menu-icon">
                    <Icon />
                  </span>
                  {label}
                </NavLink>
              ))}
            </nav>

            <div className="mobile-menu-card mobile-menu-conta">
              <span className="mobile-menu-user">
                <span className="avatar avatar-lg" aria-hidden="true">
                  {user.email.charAt(0).toUpperCase()}
                </span>
                <span className="mobile-menu-email">{user.email}</span>
              </span>
              <button
                type="button"
                className="button button-outline"
                onClick={handleLogout}
                disabled={leaving}
              >
                <IconLogout width={16} height={16} />
                {leaving ? 'Saindo…' : 'Sair'}
              </button>
            </div>
          </div>
        )}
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
    </div>
  )
}
