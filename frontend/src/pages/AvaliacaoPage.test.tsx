import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { GAD7, PHQ9 } from '../constants/questionarioAvaliacao'
import { mockApi, renderApp, testUser } from '../test/utils'

// Perfil B do Quadro 19 (TSI-03): PHQ-9 = 10 (Moderada), GAD-7 = 5 (Leve), nível N2.
const PERFIL_B = { phq9: [2, 2, 1, 1, 1, 1, 1, 1, 0], gad7: [1, 1, 1, 1, 1, 0, 0] }

const resultadoPerfilB = {
  escore_phq9: 10,
  escore_gad7: 5,
  faixa_phq9: 'moderada',
  faixa_gad7: 'leve',
  nivel: 'atencao',
  orientacao: 'Recomendamos conversar com um profissional de saúde.',
  recomendacoes: [],
}

const LABELS = ['Nenhuma vez', 'Vários dias', 'Mais da metade dos dias', 'Quase todos os dias']

// A avaliação mostra uma pergunta por cartão. `null` pula a pergunta sem responder.
async function responder(respostas: { phq9: (number | null)[]; gad7: (number | null)[] }) {
  const user = userEvent.setup()
  for (const [instrumento, valores] of [
    [PHQ9, respostas.phq9],
    [GAD7, respostas.gad7],
  ] as const) {
    for (let index = 0; index < instrumento.items.length; index++) {
      const parte = await screen.findByRole('region', { name: instrumento.title })
      const item = within(parte).getByRole('group', {
        name: `${index + 1}. ${instrumento.items[index]}`,
      })
      const valor = valores[index]
      if (valor !== null && valor !== undefined) {
        await user.click(within(item).getByRole('radio', { name: LABELS[valor] }))
      }
      // Avança na hora, sem esperar o avanço automático.
      await user.click(screen.getByRole('button', { name: /^(Próxima|Revisar respostas)/ }))
    }
  }
  await screen.findByRole('heading', { name: 'Revise suas respostas' })
  return user
}

function postCalls(fetchMock: ReturnType<typeof mockApi>) {
  return fetchMock.mock.calls.filter(([, init]) => init?.method === 'POST')
}

describe('AvaliacaoPage (R08, R10)', () => {
  beforeEach(() => {
    sessionStorage.setItem('sintoniza.token', 'header.payload.signature')
  })

  it('mostra uma pergunta por cartão, o aviso de periodicidade e o botão "Preciso de ajuda agora"', async () => {
    mockApi({ 'GET /api/me': { status: 200, body: testUser } })
    renderApp('/avaliacoes/nova')

    expect(
      await screen.findByRole('heading', { name: 'Avaliação quinzenal', level: 1 }),
    ).toBeInTheDocument()
    expect(screen.getByText(/o recomendado é responder a cada duas semanas/)).toBeInTheDocument()
    expect(screen.getByText('Pergunta 1 de 16')).toBeInTheDocument()
    expect(screen.getByText(PHQ9.stem)).toBeInTheDocument()
    expect(screen.getAllByRole('group')).toHaveLength(1)
    expect(screen.getByRole('group', { name: `1. ${PHQ9.items[0]}` })).toBeInTheDocument()
    expect(screen.getAllByRole('radio')).toHaveLength(4)
    expect(screen.queryAllByRole('radio', { checked: true })).toHaveLength(0)
    expect(screen.getByRole('button', { name: '← Voltar' })).toBeDisabled()
    expect(screen.getByRole('link', { name: 'Preciso de ajuda agora' })).toBeInTheDocument()
  })

  it('avança sozinho ao escolher uma opção e permite voltar sem perder a resposta', async () => {
    mockApi({ 'GET /api/me': { status: 200, body: testUser } })
    renderApp('/avaliacoes/nova')
    const user = userEvent.setup()

    await user.click(await screen.findByRole('radio', { name: 'Vários dias' }))

    expect(await screen.findByRole('group', { name: `2. ${PHQ9.items[1]}` })).toBeInTheDocument()
    expect(screen.getByText('1 de 16 respondidas')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '← Voltar' }))

    expect(screen.getByRole('group', { name: `1. ${PHQ9.items[0]}` })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Vários dias' })).toBeChecked()
  })

  it('o GAD-7 começa depois da última pergunta do PHQ-9', async () => {
    mockApi({ 'GET /api/me': { status: 200, body: testUser } })
    renderApp('/avaliacoes/nova')
    const user = userEvent.setup()

    await user.click(await screen.findByRole('button', { name: 'Ir para PHQ-9, pergunta 9' }))
    await user.click(screen.getByRole('button', { name: 'Próxima →' }))

    const parte = screen.getByRole('region', { name: GAD7.title })
    expect(within(parte).getByText(GAD7.stem)).toBeInTheDocument()
    expect(within(parte).getByRole('group', { name: `1. ${GAD7.items[0]}` })).toBeInTheDocument()
  })

  it('bloqueia o envio com item sem resposta e lista as pendências', async () => {
    const fetchMock = mockApi({ 'GET /api/me': { status: 200, body: testUser } })
    renderApp('/avaliacoes/nova')

    // Responde só os itens 1 a 3 do PHQ-9 e 1 a 6 do GAD-7.
    const user = await responder({
      phq9: [0, 0, 0, null, null, null, null, null, null],
      gad7: [0, 0, 0, 0, 0, 0, null],
    })
    await user.click(screen.getByRole('button', { name: 'Concluir avaliação' }))

    const alerta = screen.getByRole('alert')
    expect(alerta).toHaveTextContent('Responda a todas as perguntas para concluir a avaliação.')
    const pendencias = within(alerta).getAllByRole('button')
    expect(pendencias.map((link) => link.textContent)).toEqual([
      'PHQ-9, pergunta 4',
      'PHQ-9, pergunta 5',
      'PHQ-9, pergunta 6',
      'PHQ-9, pergunta 7',
      'PHQ-9, pergunta 8',
      'PHQ-9, pergunta 9',
      'GAD-7, pergunta 7',
    ])
    expect(screen.getAllByText('Sem resposta')).toHaveLength(7)
    expect(postCalls(fetchMock)).toHaveLength(0)

    // A pendência leva direto ao cartão da pergunta, já marcado como sem resposta.
    await user.click(within(alerta).getByRole('button', { name: 'PHQ-9, pergunta 4' }))
    expect(screen.getByRole('group', { name: `4. ${PHQ9.items[3]}` })).toBeInTheDocument()
    expect(screen.getByText('Responda esta pergunta.')).toBeInTheDocument()
  })

  it('envio válido leva à tela de resultado (TSI-03, perfil B)', async () => {
    const fetchMock = mockApi({
      'GET /api/me': { status: 200, body: testUser },
      'POST /api/avaliacoes': { status: 201, body: resultadoPerfilB },
    })
    renderApp('/avaliacoes/nova')

    const user = await responder(PERFIL_B)
    await user.click(screen.getByRole('button', { name: 'Concluir avaliação' }))

    expect(
      await screen.findByRole('heading', { name: 'Resultado da avaliação', level: 1 }),
    ).toBeInTheDocument()
    const [[, init]] = postCalls(fetchMock)
    expect(JSON.parse(String(init?.body))).toEqual(PERFIL_B)
  })

  it('item 9 do PHQ-9 ≥ 1 abre a Tela de Ajuda Imediata', async () => {
    mockApi({
      'GET /api/me': { status: 200, body: testUser },
      'POST /api/avaliacoes': {
        status: 201,
        body: { ...resultadoPerfilB, nivel: 'crise', orientacao: '' },
      },
    })
    renderApp('/avaliacoes/nova')

    const user = await responder({ ...PERFIL_B, phq9: [...PERFIL_B.phq9.slice(0, 8), 1] })
    await user.click(screen.getByRole('button', { name: 'Concluir avaliação' }))

    expect(
      await screen.findByRole('heading', { name: 'Ajuda Imediata', level: 1 }),
    ).toBeInTheDocument()
    expect(screen.queryByText('Resultado da avaliação')).not.toBeInTheDocument()
  })

  it('item 9 do PHQ-9 ≥ 1 abre a Tela de Ajuda mesmo se o envio falhar (D3)', async () => {
    mockApi({
      'GET /api/me': { status: 200, body: testUser },
      'POST /api/avaliacoes': { status: 500, body: { detail: 'erro' } },
    })
    renderApp('/avaliacoes/nova')

    const user = await responder({ ...PERFIL_B, phq9: [...PERFIL_B.phq9.slice(0, 8), 3] })
    await user.click(screen.getByRole('button', { name: 'Concluir avaliação' }))

    expect(
      await screen.findByRole('heading', { name: 'Ajuda Imediata', level: 1 }),
    ).toBeInTheDocument()
  })

  it('falha no envio sem risco mantém as respostas e mostra o erro', async () => {
    mockApi({
      'GET /api/me': { status: 200, body: testUser },
      'POST /api/avaliacoes': { status: 503, body: { detail: 'indisponível' } },
    })
    renderApp('/avaliacoes/nova')

    const user = await responder(PERFIL_B)
    await user.click(screen.getByRole('button', { name: 'Concluir avaliação' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'O serviço está indisponível no momento. Tente novamente em instantes.',
    )
    expect(screen.getByText('16 de 16 respondidas')).toBeInTheDocument()
    expect(screen.queryByText('Sem resposta')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Concluir avaliação' })).toBeEnabled()
  })
})
