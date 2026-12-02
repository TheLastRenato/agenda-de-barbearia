import { barbers } from '../../../data/barbers'
import { PlaceholderImage } from '../../../components/ui/PlaceholderImage'
import type { Barber } from '../../../types'

interface StepBarberProps {
  selected: Barber | null
  onSelect: (barber: Barber) => void
}

export function StepBarber({ selected, onSelect }: StepBarberProps) {
  return (
    <div>
      <h3 className="text-xl text-foreground">Escolha o barbeiro</h3>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {barbers.map((barber) => (
          <button
            key={barber.id}
            onClick={() => onSelect(barber)}
            className={[
              'overflow-hidden rounded-[var(--radius-card)] border text-left transition-colors',
              selected?.id === barber.id
                ? 'border-accent ring-1 ring-accent'
                : 'border-border hover:border-foreground/30',
            ].join(' ')}
          >
            <PlaceholderImage label={barber.name} />
            <div className="p-2.5">
              <p className="text-xs font-medium text-foreground leading-tight">
                {barber.name.split(' ')[0]}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
