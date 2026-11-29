import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { mockApi, renderApp, testUser } from '../test/utils'

// Botões que levam ao check-in diário (C02/R05). O DEF-10 passou pelas revisões porque
// nenhum teste clicava no botão do histórico; aqui o clique abre a tela pela rota de App.tsx.

const checkinRoutes = {
  'GET /api/me': { status: 200, body: testUser },
  'GET /api/checkins/hoje': { status: 404, body: { detail: 'Check-in not found' } },
}

async function expectCheckinOpened() {
  // A etapa 1 do check-in (vocabulário do check-in, Quadro 8).
  expect(
    await screen.findByRole('heading', { name: 'Como você está hoje?', level: 1 }),
  ).toBeInTheDocument()
  expect(screen.getByTestId('location')).toHaveTextContent(/^\/dailycheckin$/)
}

describe('navegação para o check-in diário', () => {
  beforeEach(() => {
    sessionStorage.setItem('sintoniza.token', 'header.payload.signature')
  })

  it('"Fazer o primeiro check-in", com o histórico vazio, abre a tela do check-in', async () => {
    mockApi({
      ...checkinRoutes,
      'GET /api/checkins': { status: 200, body: [] },
      'GET /api/avaliacoes': { status: 200, body: [] },
    })
    renderApp('/historico', { showLocation: true })

    await userEvent.click(await screen.findByRole('button', { name: 'Fazer o primeiro check-in' }))

    await expectCheckinOpened()
  })

  it('"Fazer check-in", na página inicial, abre a tela do check-in', async () => {
    mockApi(checkinRoutes)
    renderApp('/', { showLocation: true })

    await userEvent.click(await screen.findByRole('button', { name: 'Fazer check-in' }))

    await expectCheckinOpened()
  })
})
