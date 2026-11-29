import { useLocation } from 'react-router'

// Mostra o caminho atual; o roteador casa rotas sem diferenciar maiúsculas, então
// conferir só a tela não pega uma navegação com grafia diferente da rota (#84).
export function LocationDisplay() {
  return <output data-testid="location">{useLocation().pathname}</output>
}
