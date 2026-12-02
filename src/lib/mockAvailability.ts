import type { TimeSlot } from '../types'

const ALL_SLOTS = [
  '09:00', '09:40', '10:20', '11:00', '11:40',
  '13:00', '13:40', '14:20', '15:00', '15:40',
  '16:20', '17:00', '17:40', '18:20', '19:00',
]

/**
 * Retorna os horários disponíveis para um barbeiro numa data.
 *
 * Implementação atual: simulação determinística local (sem backend).
 * A assinatura da função já é compatível com uma futura chamada de API
 * (ex: `await fetchAvailability(barberId, date)`), então trocar a
 * implementação interna não deve exigir mudanças nos componentes que
 * a consomem.
 */
export function getAvailability(barberId: string, date: string): TimeSlot[] {
  const seed = hashString(`${barberId}-${date}`)

  return ALL_SLOTS.map((time, index) => ({
    time,
    // Um horário é indisponível de forma pseudo-aleatória, mas estável
    // por barbeiro+data (não muda a cada re-render).
    available: (seed + index * 7) % 5 !== 0,
  }))
}

function hashString(input: string): number {
  let hash = 0
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}
