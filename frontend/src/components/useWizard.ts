import { useEffect, useRef, useState } from 'react'

// Tempo para a pessoa ver a opção marcada antes do próximo cartão.
const AVANCO_AUTOMATICO_MS = 350

/** Passo atual, direção da animação, foco no cartão novo e avanço automático. */
export function useWizard(ultimoPasso: number) {
  const [passo, setPasso] = useState(0)
  const [direcao, setDirecao] = useState<'frente' | 'tras'>('frente')
  const cartaoRef = useRef<HTMLDivElement>(null)
  const avancoRef = useRef<number | undefined>(undefined)
  const viaPonteiroRef = useRef(false)
  const primeiroPassoRef = useRef(true)

  // Leva o foco ao cartão novo (menos no primeiro desenho) para o leitor de tela anunciá-lo.
  useEffect(() => {
    if (primeiroPassoRef.current) {
      primeiroPassoRef.current = false
      return
    }
    cartaoRef.current?.focus({ preventScroll: true })
  }, [passo])

  useEffect(() => () => window.clearTimeout(avancoRef.current), [])

  function irPara(destino: number) {
    window.clearTimeout(avancoRef.current)
    const alvo = Math.max(0, Math.min(ultimoPasso, destino))
    setDirecao(alvo >= passo ? 'frente' : 'tras')
    setPasso(alvo)
  }

  /** Marca que a próxima resposta veio de clique ou toque (e não das setas do teclado). */
  function marcarPonteiro() {
    viaPonteiroRef.current = true
  }

  /**
   * Chamado depois de registrar uma resposta. Avança sozinho só no clique ou toque: com as
   * setas do teclado a pessoa ainda está escolhendo entre as opções.
   */
  function aposResponder() {
    if (!viaPonteiroRef.current) return
    viaPonteiroRef.current = false
    window.clearTimeout(avancoRef.current)
    const proximo = passo + 1
    if (proximo > ultimoPasso) return
    avancoRef.current = window.setTimeout(() => irPara(proximo), AVANCO_AUTOMATICO_MS)
  }

  return { passo, direcao, cartaoRef, irPara, marcarPonteiro, aposResponder }
}
