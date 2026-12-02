import { useMemo } from 'react'
import { getUpcomingDates, formatDateShort } from '../../../lib/date'

interface StepDateProps {
  selected: string | null
  onSelect: (date: string) => void
}

export function StepDate({ selected, onSelect }: StepDateProps) {
  const dates = useMemo(() => getUpcomingDates(14), [])

  return (
    <div>
      <h3 className="text-xl text-foreground">Escolha a data</h3>
      <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
        {dates.map((date) => (
          <button
            key={date}
            onClick={() => onSelect(date)}
            className={[
              'rounded-[var(--radius-button)] border px-2 py-3 text-center text-sm transition-colors',
              selected === date
                ? 'border-accent bg-accent/5 text-foreground'
                : 'border-border text-foreground-muted hover:border-foreground/30 hover:text-foreground',
            ].join(' ')}
          >
            {formatDateShort(date)}
          </button>
        ))}
      </div>
    </div>
  )
}
