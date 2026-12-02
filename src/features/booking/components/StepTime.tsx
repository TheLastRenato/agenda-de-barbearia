import { useMemo } from 'react'
import { getAvailability } from '../../../lib/mockAvailability'

interface StepTimeProps {
  barberId: string
  date: string
  selected: string | null
  onSelect: (time: string) => void
}

export function StepTime({ barberId, date, selected, onSelect }: StepTimeProps) {
  const slots = useMemo(() => getAvailability(barberId, date), [barberId, date])
  const hasAvailability = slots.some((s) => s.available)

  return (
    <div>
      <h3 className="text-xl text-foreground">Escolha o horário</h3>

      {!hasAvailability ? (
        <p className="mt-4 text-sm text-foreground-muted">
          Sem horários disponíveis nesta data. Volte e escolha outro dia.
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {slots.map((slot) => (
            <button
              key={slot.time}
              disabled={!slot.available}
              onClick={() => onSelect(slot.time)}
              className={[
                'rounded-[var(--radius-button)] border px-2 py-2.5 text-sm transition-colors',
                !slot.available
                  ? 'cursor-not-allowed border-border/60 text-foreground-muted/40 line-through'
                  : selected === slot.time
                  ? 'border-accent bg-accent/5 text-foreground'
                  : 'border-border text-foreground-muted hover:border-foreground/30 hover:text-foreground',
              ].join(' ')}
            >
              {slot.time}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
