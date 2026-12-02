const WEEKDAY_LABELS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const MONTH_LABELS = [
  'jan', 'fev', 'mar', 'abr', 'mai', 'jun',
  'jul', 'ago', 'set', 'out', 'nov', 'dez',
]

/** Gera os próximos N dias a partir de hoje como ISO strings (YYYY-MM-DD). */
export function getUpcomingDates(days: number): string[] {
  const dates: string[] = []
  const today = new Date()

  for (let i = 0; i < days; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    dates.push(toIsoDate(d))
  }

  return dates
}

export function toIsoDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Formata uma data ISO para exibição curta, ex: "Sex, 12 set" */
export function formatDateShort(isoDate: string): string {
  const date = parseIsoDate(isoDate)
  const weekday = WEEKDAY_LABELS[date.getDay()]
  const day = date.getDate()
  const month = MONTH_LABELS[date.getMonth()]
  return `${weekday}, ${day} ${month}`
}

/** Formata uma data ISO para exibição em mensagens, ex: "12/09" */
export function formatDateDisplay(isoDate: string): string {
  const date = parseIsoDate(isoDate)
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${day}/${month}`
}

function parseIsoDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(year, month - 1, day)
}
