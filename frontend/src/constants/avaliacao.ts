import type { Faixa } from '../api/avaliacoes'
import type { Nivel } from '../api/checkins'

export const faixaLabels: Record<Faixa, string> = {
  minima: 'Mínima',
  leve: 'Leve',
  moderada: 'Moderada',
  moderadamente_grave: 'Moderadamente grave',
  grave: 'Grave',
}

export const nivelLabels: Record<Nivel, string> = {
  autocuidado: 'Autocuidado',
  atencao: 'Procurar a UBS',
  prioritario: 'Procurar atendimento nos próximos dias',
  crise: 'Ajuda imediata',
}
