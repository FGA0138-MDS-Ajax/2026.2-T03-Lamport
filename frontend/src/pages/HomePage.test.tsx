import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { mockApi, renderApp, testUser } from '../test/utils'

// Cartão "Check-in de hoje" da página inicial (vocabulário do check-in, Quadro 7;
// protótipo M-01a e M-01b). GET /api/checkins/hoje responde 204 quando ainda não há
// check-in no dia (Arquitetura v2.6, Quadro 6).

const hoje = {
  p1: 4,
  p2: 0,
  p3: 4,
  p4: 0,
  p5: false,
  nivel: 'autocuidado',
  tags: [],
  recomendacoes: [],
}

async function cartaoCheckin() {
  return within(
    (await screen.findByRole('heading', { name: 'Check-in de hoje', level: 2 })).closest(
      'section',
    ) as HTMLElement,
  )
}

describe('HomePage: cartão "Check-in de hoje"', () => {
  beforeEach(() => {
    sessionStorage.setItem('sintoniza.token', 'header.payload.signature')
  })

  it('mostra "Carregando…" enquanto consulta o check-in do dia', async () => {
    const fetchMock = mockApi({ 'GET /api/me': { status: 200, body: testUser } })
    // A consulta do dia nunca termina: o cartão fica no estado de carregamento.
    const responderApi = fetchMock.getMockImplementation()!
    fetchMock.mockImplementation((input, init) =>
      new URL(String(input)).pathname === '/api/checkins/hoje'
        ? new Promise<Response>(() => {})
        : responderApi(input, init),
    )
    renderApp('/')

    const cartao = await cartaoCheckin()
    expect(cartao.getByRole('status')).toHaveTextContent('Carregando…')
    expect(cartao.queryByRole('button')).not.toBeInTheDocument()
  })

  it('sem check-in no dia (204), convida a fazer o check-in', async () => {
    mockApi({
      'GET /api/me': { status: 200, body: testUser },
      'GET /api/checkins/hoje': { status: 204 },
    })
    renderApp('/')

    const cartao = await cartaoCheckin()
    expect(await cartao.findByRole('button', { name: 'Fazer check-in' })).toBeInTheDocument()
    expect(cartao.queryByText('Feito')).not.toBeInTheDocument()
    expect(cartao.queryByText(/Você já fez o check-in de hoje/)).not.toBeInTheDocument()
  })

  it('com check-in no dia (200), mostra "Feito" e leva ao resultado do dia', async () => {
    mockApi({
      'GET /api/me': { status: 200, body: testUser },
      'GET /api/checkins/hoje': { status: 200, body: hoje },
    })
    renderApp('/', { showLocation: true })

    const cartao = await cartaoCheckin()
    expect(await cartao.findByText('Feito')).toBeInTheDocument()
    expect(
      cartao.getByText('Você já fez o check-in de hoje. Um novo check-in fica disponível amanhã.'),
    ).toBeInTheDocument()
    expect(cartao.queryByRole('button', { name: 'Fazer check-in' })).not.toBeInTheDocument()

    await userEvent.click(cartao.getByRole('button', { name: 'Ver check-in de hoje' }))

    // A tela do check-in mostra o resultado já registrado, e não o formulário.
    expect(
      await screen.findByRole('heading', { name: 'Conteúdos para hoje', level: 1 }),
    ).toBeInTheDocument()
    expect(screen.getByTestId('location')).toHaveTextContent(/^\/dailycheckin$/)
  })

  it('se a consulta falhar, mantém o botão "Fazer check-in" disponível', async () => {
    mockApi({
      'GET /api/me': { status: 200, body: testUser },
      'GET /api/checkins/hoje': { status: 500, body: { detail: 'Erro interno' } },
    })
    renderApp('/')

    const cartao = await cartaoCheckin()
    expect(await cartao.findByRole('button', { name: 'Fazer check-in' })).toBeInTheDocument()
    expect(cartao.queryByText('Feito')).not.toBeInTheDocument()
  })
})
