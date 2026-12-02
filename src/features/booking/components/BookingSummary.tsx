import { CalendarDays, Clock, Scissors, User } from 'lucide-react'
import type { BookingState } from '../../../types'
import { formatDateShort } from '../../../lib/date'
import { formatCurrency, formatDuration } from '../../../lib/format'

interface BookingSummaryProps {
  state: BookingState
}

export function BookingSummary({ state }: BookingSummaryProps) {
  const { service, barber, date, time } = state

  if (!service && !barber && !date && !time) return null

  return (
    <div className="rounded-[var(--radius-card)] border border-border bg-surface-sunken/50 p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-foreground-muted">
        Resumo
      </p>
      <div className="mt-2 space-y-1.5 text-sm text-foreground">
        {service && (
          <p className="flex items-center gap-2">
            <Scissors size={14} className="text-accent" />
            {service.name} · {formatDuration(service.durationMinutes)} · {formatCurrency(service.price)}
          </p>
        )}
        {barber && (
          <p className="flex items-center gap-2">
            <User size={14} className="text-accent" />
            {barber.name}
          </p>
        )}
        {date && (
          <p className="flex items-center gap-2">
            <CalendarDays size={14} className="text-accent" />
            {formatDateShort(date)}
          </p>
        )}
        {time && (
          <p className="flex items-center gap-2">
            <Clock size={14} className="text-accent" />
            {time}
          </p>
        )}
      </div>
    </div>
  )
}
