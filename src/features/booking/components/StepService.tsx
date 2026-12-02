import { services } from '../../../data/services'
import { formatCurrency, formatDuration } from '../../../lib/format'
import type { Service } from '../../../types'

interface StepServiceProps {
  selected: Service | null
  onSelect: (service: Service) => void
}

export function StepService({ selected, onSelect }: StepServiceProps) {
  return (
    <div>
      <h3 className="text-xl text-foreground">Escolha o serviço</h3>
      <div className="mt-4 space-y-2">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => onSelect(service)}
            className={[
              'flex w-full items-center justify-between gap-4 rounded-[var(--radius-card)] border p-4 text-left transition-colors',
              selected?.id === service.id
                ? 'border-accent bg-accent/5'
                : 'border-border hover:border-foreground/30',
            ].join(' ')}
          >
            <div>
              <p className="text-[0.9375rem] text-foreground">{service.name}</p>
              <p className="text-xs text-foreground-muted">{formatDuration(service.durationMinutes)}</p>
            </div>
            <span className="font-display text-lg text-accent">{formatCurrency(service.price)}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
