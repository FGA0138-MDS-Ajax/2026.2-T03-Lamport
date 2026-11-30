// Verificação do DEF-11 (issue #101, PR #102): rótulos dos níveis N0 e N2 no resultado (R09) e no histórico (R12).
// O roteiro TSI-03 usa o perfil B (N1) e não passa por esses dois rótulos; este script cobre os dois.
// Esperado (Visão v3.0, seção 1.1; Vocabulário da avaliação, Quadro 10): N0 "Autocuidado" e
// N2 "Procurar atendimento nos próximos dias".
//
// Uso: BASE=http://localhost:8080 node def11-rotulos.mjs <pasta-de-saida>
// Requer playwright-core e o Google Chrome instalados. Termina com código 1 se alguma verificação falhar.
import { chromium } from 'playwright-core'
import fs from 'node:fs'

const BASE = process.env.BASE ?? 'http://localhost:8080'
const OUT = process.argv[2] ?? '.'
fs.mkdirSync(OUT, { recursive: true })
const SENHA = 'SenhaTeste123'
const email = `def11-${Date.now()}@example.com`
const log = []
let ok = true
const check = (descricao, passou) => {
  const linha = `${passou ? 'OK  ' : 'FALHA'} ${descricao}`
  log.push(linha)
  console.log(linha)
  ok = ok && passou
}

// Respostas fictícias. N0: todos os itens em 0. N2: PHQ-9 = 20 com o item 9 em 0 (R-A2).
const PERFIS = {
  N0: { phq9: [0, 0, 0, 0, 0, 0, 0, 0, 0], gad7: [0, 0, 0, 0, 0, 0, 0], nivel: 'autocuidado', rotulo: 'Autocuidado' },
  N2: {
    phq9: [3, 3, 3, 3, 3, 3, 2, 0, 0],
    gad7: [0, 0, 0, 0, 0, 0, 0],
    nivel: 'prioritario',
    rotulo: 'Procurar atendimento nos próximos dias',
  },
}

const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage()
// O cabeçalho do site é sticky: volta ao topo antes da captura de página inteira.
const shot = async (nome) => {
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(150)
  return page.screenshot({ path: `${OUT}/${nome}.png`, fullPage: true })
}
const texto = async () => {
  await page.waitForTimeout(600)
  return page.locator('body').innerText()
}

await page.goto(`${BASE}/cadastro`)
await page.getByLabel('E-mail').fill(email)
await page.getByLabel('Senha', { exact: true }).fill(SENHA)
await page.getByLabel('Confirme a senha').fill(SENHA)
await page.locator('input[type=checkbox]').nth(0).check()
await page.locator('input[type=checkbox]').nth(1).check()
await page.getByRole('button', { name: 'Criar conta' }).click()
await page.waitForURL(/\/login/)
await page.getByLabel('E-mail').fill(email)
await page.getByLabel('Senha').fill(SENHA)
await page.getByRole('button', { name: 'Entrar' }).click()
await page.waitForURL((u) => !u.pathname.startsWith('/login'))

for (const [nome, perfil] of Object.entries(PERFIS)) {
  const resposta = await page.evaluate(
    async ({ phq9, gad7 }) => {
      const r = await fetch('/api/avaliacoes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${sessionStorage.getItem('sintoniza.token')}`,
        },
        body: JSON.stringify({ phq9, gad7 }),
      })
      return { status: r.status, body: await r.json() }
    },
    { phq9: perfil.phq9, gad7: perfil.gad7 },
  )
  check(`${nome}: API 201 com nível ${perfil.nivel}`, resposta.status === 201 && resposta.body.nivel === perfil.nivel)
}

await page.goto(`${BASE}/historico`)
await page.waitForLoadState('networkidle')
const historico = await texto()
await shot('def11-01-historico')
for (const [nome, perfil] of Object.entries(PERFIS)) {
  check(`${nome}: histórico mostra "${perfil.rotulo}"`, historico.includes(perfil.rotulo))
}
check('histórico não mostra os rótulos antigos', !historico.includes('Atenção prioritária') && !historico.includes('Orientação de autocuidado'))

const ids = await page
  .locator('a[href^="/avaliacoes/"]:not([href="/avaliacoes/nova"])')
  .evaluateAll((links) => links.map((a) => a.getAttribute('href')))
for (const [i, href] of ids.entries()) {
  await page.goto(`${BASE}${href}`)
  await page.waitForLoadState('networkidle')
  const tela = await texto()
  const perfil = Object.values(PERFIS).find((p) => tela.includes(p.rotulo))
  await shot(`def11-0${i + 2}-resultado`)
  check(`resultado ${href} mostra o rótulo ${perfil ? `"${perfil.rotulo}"` : 'esperado'}`, Boolean(perfil))
}
check('2 avaliações abertas pelo histórico', ids.length === 2)

await browser.close()
fs.writeFileSync(`${OUT}/def11-execucao.txt`, `${new Date().toISOString()} BASE=${BASE}\n${log.join('\n')}\n`)
console.log(ok ? 'DEF-11: APROVADO' : 'DEF-11: FALHA')
process.exit(ok ? 0 : 1)
