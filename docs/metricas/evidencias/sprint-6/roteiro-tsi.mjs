// Ciclo final do roteiro de sistema (TSI-01 a TSI-05), Quadro 26 da Visão (Sprint 6, issue #86).
// Executa as jornadas no navegador, confere o resultado esperado e salva capturas de tela como evidência.
// Interface da main depois do PR #95 (check-in em duas etapas com botões de opção).
//
// Uso: BASE=http://localhost:8080 node roteiro-tsi.mjs <pasta-de-saida>
// Requer playwright-core e o Google Chrome instalados. Termina com código 1 se algum caso falhar.
import { chromium } from 'playwright-core'
import fs from 'node:fs'

const BASE = process.env.BASE ?? 'http://localhost:8080'
const OUT = process.argv[2] ?? '.'
fs.mkdirSync(OUT, { recursive: true })
const stamp = Date.now()
const SENHA = 'SenhaTeste123'
const log = []
const resultados = {}
const note = (caso, msg) => {
  log.push(`${caso}: ${msg}`)
  console.log(`${caso}: ${msg}`)
}
const check = (caso, descricao, ok) => {
  note(caso, `${ok ? 'OK  ' : 'FALHA'} ${descricao}`)
  resultados[caso] = (resultados[caso] ?? true) && ok
}

const browser = await chromium.launch({ channel: 'chrome', headless: true })
// O cabeçalho do site é sticky: com a página rolada, a captura de página inteira o desenha no meio.
// Volta ao topo antes de cada captura.
const shot = async (page, nome) => {
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(150)
  return page.screenshot({ path: `${OUT}/${nome}.png`, fullPage: true })
}
// As páginas entram com animação curta: espera o fim dela antes de ler o texto.
const textoMain = async (page) => {
  await page.waitForTimeout(600)
  return page.locator('body').innerText()
}

async function novoContexto() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } })
  return { ctx, page: await ctx.newPage() }
}

async function cadastrarELogar(page, email, prefixo) {
  await page.goto(`${BASE}/cadastro`)
  await page.getByLabel('E-mail').fill(email)
  await page.getByLabel('Senha', { exact: true }).fill(SENHA)
  await page.getByLabel('Confirme a senha').fill(SENHA)
  const boxes = page.locator('input[type=checkbox]')
  await boxes.nth(0).check()
  await boxes.nth(1).check()
  await shot(page, `${prefixo}-01-cadastro`)
  await page.getByRole('button', { name: 'Criar conta' }).click()
  await page.waitForURL(/\/login/)
  await shot(page, `${prefixo}-02-pos-cadastro`)
  await page.getByLabel('E-mail').fill(email)
  await page.getByLabel('Senha').fill(SENHA)
  await page.getByRole('button', { name: 'Entrar' }).click()
  await page.waitForURL((u) => !u.pathname.startsWith('/login'))
  await page.waitForLoadState('networkidle')
  await shot(page, `${prefixo}-03-logado`)
  note(prefixo, `após cadastro e login a URL é ${page.url()}`)
}

// respostas: [P1, P2, P3, P4] pelo rótulo da opção (null = não marcar) e p5 = 'Sim' | 'Não'.
async function fazerCheckin(page, respostas, p5, prefixo) {
  await page.goto(`${BASE}/dailycheckin`)
  await page.waitForSelector('#checkin-title')
  const perguntas = page.locator('fieldset.pergunta-card')
  for (let i = 0; i < respostas.length; i++) {
    if (respostas[i] !== null) {
      await perguntas.nth(i).getByLabel(respostas[i], { exact: true }).check()
    }
  }
  await shot(page, `${prefixo}-04-checkin-etapa1`)
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByText('Uma última pergunta').waitFor()
  await page.getByLabel(p5, { exact: true }).check()
  await shot(page, `${prefixo}-05-checkin-etapa2`)
  const respPromise = page.waitForResponse(
    (r) => r.url().endsWith('/api/checkins') && r.request().method() === 'POST',
  )
  await page.getByRole('button', { name: 'Concluir check-in' }).click()
  const resp = await respPromise
  const corpo = await resp.json()
  note(prefixo, `POST /api/checkins → ${resp.status()} ${JSON.stringify(corpo)}`)
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(500)
  await shot(page, `${prefixo}-06-apos-checkin`)
  note(prefixo, `após o envio a URL é ${page.url()}`)
  return { status: resp.status(), corpo }
}

async function responderAvaliacao(page, phq9, gad7) {
  const partes = page.locator('section.avaliacao-parte')
  const rotulos = ['Nenhuma vez', 'Vários dias', 'Mais da metade dos dias', 'Quase todos os dias']
  for (const [parte, valores] of [phq9, gad7].entries()) {
    const itens = partes.nth(parte).locator('fieldset')
    for (let i = 0; i < valores.length; i++) {
      await itens.nth(i).getByLabel(rotulos[valores[i]], { exact: true }).check()
    }
  }
}

// TSI-04: Ajuda Imediata sem login.
{
  const { ctx, page } = await novoContexto()
  await page.goto(`${BASE}/login`)
  const botao = page.getByRole('link', { name: /Preciso de ajuda agora/ })
  check('TSI-04', 'botão "Preciso de ajuda agora" visível na tela de login sem sessão', await botao.isVisible())
  await shot(page, 'tsi04-01-login-sem-sessao')
  await botao.click()
  await page.waitForURL(/\/risco/)
  // A página entra com animação: espera o conteúdo antes de conferir e capturar.
  await page.getByText('188').first().waitFor()
  await page.waitForTimeout(600)
  const texto = await page.locator('body').innerText()
  check('TSI-04', `Tela de Ajuda aberta (${new URL(page.url()).pathname}) com CVV 188 e SAMU 192`, texto.includes('188') && texto.includes('192'))
  await shot(page, 'tsi04-02-tela-ajuda')
  await ctx.close()
}

// TSI-01: jornada principal do check-in (P1 = 2, demais favoráveis).
{
  const { ctx, page } = await novoContexto()
  await cadastrarELogar(page, `tsi01-${stamp}@exemplo.com`, 'tsi01')
  const { status, corpo } = await fazerCheckin(page, ['Ruim', 'Nada', 'Muito bom', 'Nada'], 'Não', 'tsi01')
  check('TSI-01', 'API: 201, tags = [humor], 1 recomendação da regra R-D2', status === 201 && JSON.stringify(corpo.tags) === '["humor"]' && corpo.recomendacoes?.length === 1 && corpo.recomendacoes[0].regra === 'R-D2')
  const texto = await textoMain(page)
  check('TSI-01', 'tela mostra o material recomendado', texto.includes(corpo.recomendacoes?.[0]?.titulo ?? '§'))
  await page.getByText('Por que estou vendo isto?').first().click()
  const motivo = 'Você indicou humor ruim ou muito ruim hoje.'
  check('TSI-01', `motivo da R-D2 exibido: "${motivo}"`, await page.getByText(motivo).first().isVisible())
  await shot(page, 'tsi01-07-motivo-aberto')
  const link = page.getByRole('link', { name: /Abrir no site oficial/ }).first()
  const href = await link.getAttribute('href')
  const target = await link.getAttribute('target')
  const rel = (await link.getAttribute('rel')) ?? ''
  check('TSI-01', `link da fonte oficial (${href}) abre em nova aba com rel="${rel}"`, /^https:\/\/([a-z0-9-]+\.)*(gov\.br|paho\.org|who\.int|cvv\.org\.br)\//.test(href ?? '') && target === '_blank' && rel.includes('noopener'))
  try {
    const [popup] = await Promise.all([ctx.waitForEvent('page', { timeout: 15000 }), link.click()])
    await popup.waitForURL(/^https:/, { timeout: 20000 })
    await popup.waitForLoadState('domcontentloaded', { timeout: 20000 })
    note('TSI-01', `nova aba aberta em ${popup.url()}`)
    await popup.screenshot({ path: `${OUT}/tsi01-08-fonte-oficial.png` })
    await popup.close()
  } catch (e) {
    note('TSI-01', `não foi possível carregar a fonte oficial no navegador de teste: ${e.message.split('\n')[0]}`)
  }
  await page.goto(`${BASE}/historico`)
  await page.waitForLoadState('networkidle')
  const hist = await textoMain(page)
  check('TSI-01', 'histórico mostra o check-in do dia com o tema Humor', hist.includes('Humor'))
  await shot(page, 'tsi01-09-historico')
  await ctx.close()
}

// TSI-02: jornada de risco no check-in (P5 = Sim).
{
  const { ctx, page } = await novoContexto()
  await cadastrarELogar(page, `tsi02-${stamp}@exemplo.com`, 'tsi02')
  const { status, corpo } = await fazerCheckin(page, ['Muito bom', 'Nada', 'Muito bom', 'Nada'], 'Sim', 'tsi02')
  check('TSI-02', 'API: 201, nível crise, sem tags e sem recomendações', status === 201 && corpo.nivel === 'crise' && corpo.tags?.length === 0 && corpo.recomendacoes?.length === 0)
  const texto = await textoMain(page)
  check('TSI-02', `Tela de Ajuda (${new URL(page.url()).pathname}) com CVV 188 e SAMU 192`, page.url().includes('/risco') && texto.includes('188') && texto.includes('192'))
  check('TSI-02', 'nenhum material recomendado na tela', (await page.getByRole('link', { name: /Abrir no site oficial/ }).count()) === 0)
  // Reabrir o check-in do dia continua levando à Tela de Ajuda (Arquitetura, Figura 3).
  await page.goto(`${BASE}/dailycheckin`)
  await page.waitForURL(/\/risco/, { timeout: 5000 }).catch(() => {})
  check('TSI-02', 'reabrir o check-in do dia leva de novo à Tela de Ajuda', page.url().includes('/risco'))
  await shot(page, 'tsi02-07-reabrir-checkin')
  await ctx.close()
}

// TSI-03: avaliação com resultado N1 (perfil B do Quadro 19) e verificação do perfil D (R-A1).
let idAvaliacaoB = null
{
  const { ctx, page } = await novoContexto()
  await cadastrarELogar(page, `tsi03-${stamp}@exemplo.com`, 'tsi03')
  await page.goto(`${BASE}/avaliacoes/nova`)
  await page.waitForSelector('#avaliacao-title')
  check('TSI-03', 'botão "Preciso de ajuda agora" visível na tela da avaliação', await page.getByRole('link', { name: /Preciso de ajuda agora/ }).first().isVisible())
  await page.getByRole('button', { name: 'Concluir avaliação' }).click()
  const bloqueio = await page.getByText('Responda a todas as perguntas para concluir a avaliação').isVisible()
  check('TSI-03', 'envio sem respostas é bloqueado com a lista do que falta', bloqueio)
  await shot(page, 'tsi03-04-envio-bloqueado')
  await responderAvaliacao(page, [2, 2, 1, 1, 1, 1, 1, 1, 0], [1, 1, 1, 1, 1, 0, 0])
  await shot(page, 'tsi03-05-perfil-b-preenchido')
  const respPromise = page.waitForResponse(
    (r) => r.url().endsWith('/api/avaliacoes') && r.request().method() === 'POST',
  )
  await page.getByRole('button', { name: 'Concluir avaliação' }).click()
  const resp = await respPromise
  const corpo = await resp.json()
  note('TSI-03', `POST /api/avaliacoes → ${resp.status()} ${JSON.stringify(corpo)}`)
  check('TSI-03', 'API: escores 10/5, faixas moderada/leve, nível atenção, 2 recomendações', resp.status() === 201 && corpo.escore_phq9 === 10 && corpo.escore_gad7 === 5 && corpo.faixa_phq9 === 'moderada' && corpo.faixa_gad7 === 'leve' && corpo.nivel === 'atencao' && corpo.recomendacoes?.length === 2)
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(500)
  const texto = await textoMain(page)
  check('TSI-03', 'resultado mostra 10 e 5, Moderada e Leve', /10/.test(texto) && /\b5\b/.test(texto) && texto.includes('Moderada') && texto.includes('Leve'))
  check('TSI-03', 'orientação de procurar a UBS', texto.includes('UBS'))
  check('TSI-03', 'aviso de que não é diagnóstico', /não é (um )?diagnóstico/i.test(texto))
  check('TSI-03', '2 materiais exibidos', (await page.getByRole('link', { name: /Abrir no site oficial/ }).count()) === 2)
  await shot(page, 'tsi03-06-resultado')
  await page.goto(`${BASE}/historico`)
  await page.waitForLoadState('networkidle')
  await shot(page, 'tsi03-07-historico')
  const linkAvaliacao = page.locator('a[href^="/avaliacoes/"]:not([href="/avaliacoes/nova"])').first()
  idAvaliacaoB = (await linkAvaliacao.getAttribute('href')).split('/').pop()
  note('TSI-03', `avaliação listada no histórico com id ${idAvaliacaoB}`)
  await linkAvaliacao.click()
  await page.waitForLoadState('networkidle')
  const reaberto = await textoMain(page)
  check('TSI-03', 'resultado reaberto pelo histórico com os mesmos escores e faixas', reaberto.includes('Moderada') && reaberto.includes('Leve') && reaberto.includes('UBS'))
  await shot(page, 'tsi03-08-resultado-pelo-historico')
  await ctx.close()
}
{
  // Verificação adicional (R10, perfil D): item 9 = "Vários dias", resto "Nenhuma vez".
  const { ctx, page } = await novoContexto()
  await cadastrarELogar(page, `perfild-${stamp}@exemplo.com`, 'perfild')
  await page.goto(`${BASE}/avaliacoes/nova`)
  await page.waitForSelector('#avaliacao-title')
  await responderAvaliacao(page, [0, 0, 0, 0, 0, 0, 0, 0, 1], [0, 0, 0, 0, 0, 0, 0])
  const respPromise = page.waitForResponse(
    (r) => r.url().endsWith('/api/avaliacoes') && r.request().method() === 'POST',
  )
  await page.getByRole('button', { name: 'Concluir avaliação' }).click()
  const corpo = await (await respPromise).json()
  await page.waitForURL(/\/risco/, { timeout: 5000 }).catch(() => {})
  const texto = await textoMain(page)
  check('Perfil D', 'API: nível crise sem recomendações; tela de Ajuda com CVV 188 e SAMU 192', corpo.nivel === 'crise' && corpo.recomendacoes?.length === 0 && page.url().includes('/risco') && texto.includes('188'))
  await shot(page, 'perfild-01-tela-ajuda')
  // Outro usuário não acessa a avaliação do perfil B (TS-03 pela interface).
  await page.goto(`${BASE}/avaliacoes/${idAvaliacaoB}`)
  await page.waitForLoadState('networkidle')
  const outro = await textoMain(page)
  check('Perfil D', 'avaliação de outro usuário não é exibida', !outro.includes('UBS') && !outro.includes('Moderada'))
  await shot(page, 'perfild-02-avaliacao-de-outro-usuario')
  await ctx.close()
}

// TSI-05: exclusão de conta pela interface.
{
  const { ctx, page } = await novoContexto()
  const email = `tsi05-${stamp}@exemplo.com`
  await cadastrarELogar(page, email, 'tsi05')
  await fazerCheckin(page, ['Regular', 'Um pouco', 'Regular', 'Um pouco'], 'Não', 'tsi05')
  await page.goto(`${BASE}/`)
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: 'Excluir conta' }).click()
  await page.getByText('Excluir sua conta?').waitFor()
  await shot(page, 'tsi05-07-confirmacao')
  const respPromise = page.waitForResponse((r) => r.url().endsWith('/api/me') && r.request().method() === 'DELETE')
  await page.getByRole('button', { name: 'Excluir definitivamente' }).click()
  const resp = await respPromise
  note('TSI-05', `DELETE /api/me → ${resp.status()}`)
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(800)
  const deslogado = await page.getByRole('button', { name: 'Sair' }).count() === 0
  check('TSI-05', `após confirmar, o usuário sai da conta (URL ${new URL(page.url()).pathname})`, resp.status() === 204 && deslogado)
  await shot(page, 'tsi05-08-apos-excluir')
  await page.goto(`${BASE}/login`)
  await page.getByLabel('E-mail').fill(email)
  await page.getByLabel('Senha').fill(SENHA)
  await page.getByRole('button', { name: 'Entrar' }).click()
  await page.waitForTimeout(1200)
  const falhou = page.url().includes('/login') && (await page.getByText('E-mail ou senha incorretos.').isVisible())
  check('TSI-05', 'login com as mesmas credenciais falha', falhou)
  await shot(page, 'tsi05-09-login-falha')
  await ctx.close()
}

await browser.close()
const linhas = Object.entries(resultados).map(([caso, ok]) => `${caso}: ${ok ? 'APROVADO' : 'NÃO ATENDIDO'}`)
console.log(`\n${linhas.join('\n')}`)
fs.writeFileSync(`${OUT}/execucao.txt`, `${new Date().toISOString()} BASE=${BASE}\n\n${log.join('\n')}\n\n${linhas.join('\n')}\n`)
process.exit(Object.values(resultados).every(Boolean) ? 0 : 1)
