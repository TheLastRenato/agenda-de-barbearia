import { useEffect, useRef } from 'react'
import { ArrowLeft, MessageCircle, X } from 'lucide-react'
import { useBookingFlow } from '../hooks/useBookingFlow'
import { StepIndicator } from './StepIndicator'
import { StepService } from './StepService'
import { StepBarber } from './StepBarber'
import { StepDate } from './StepDate'
import { StepTime } from './StepTime'
import { StepContact } from './StepContact'
import { Confirmation } from './Confirmation'
import { BookingSummary } from './BookingSummary'
import { Button } from '../../../components/ui/Button'
import { buildWhatsAppUrlFromBooking } from '../../../lib/whatsapp'
import type { Barber, Service } from '../../../types'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  initialService?: Service | null
  initialBarber?: Barber | null
}

const STEP_TITLES: Record<string, string> = {
  service: 'Passo 1 de 5',
  barber: 'Passo 2 de 5',
  date: 'Passo 3 de 5',
  time: 'Passo 4 de 5',
  contact: 'Passo 5 de 5',
  confirmation: 'Confirmado',
}

export function BookingModal({ isOpen, onClose, initialService, initialBarber }: BookingModalProps) {
  const flow = useBookingFlow(initialService, initialBarber)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const { state } = flow
  const canGoBack = flow.currentIndex > 0 && state.step !== 'confirmation'

  const whatsappFallbackUrl = buildWhatsAppUrlFromBooking(state)

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 backdrop-blur-sm sm:items-center sm:p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Agendar horário"
        tabIndex={-1}
        className="flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-2xl bg-background sm:max-w-lg sm:rounded-[var(--radius-card)]"
      >
        <StepIndicator progress={flow.progress} />

        <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
          <div className="flex items-center gap-2">
            {canGoBack && (
              <button
                onClick={flow.goBack}
                aria-label="Voltar"
                className="flex h-8 w-8 items-center justify-center rounded-full text-foreground-muted hover:bg-surface-sunken/60"
              >
                <ArrowLeft size={18} />
              </button>
            )}
            <span className="text-xs font-medium uppercase tracking-wide text-foreground-muted">
              {STEP_TITLES[state.step]}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="flex h-8 w-8 items-center justify-center rounded-full text-foreground-muted hover:bg-surface-sunken/60"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {state.step === 'service' && (
            <StepService selected={state.service} onSelect={flow.selectService} />
          )}

          {state.step === 'barber' && (
            <StepBarber selected={state.barber} onSelect={flow.selectBarber} />
          )}

          {state.step === 'date' && (
            <StepDate selected={state.date} onSelect={flow.selectDate} />
          )}

          {state.step === 'time' && state.barber && state.date && (
            <StepTime
              barberId={state.barber.id}
              date={state.date}
              selected={state.time}
              onSelect={flow.selectTime}
            />
          )}

          {state.step === 'contact' && (
            <StepContact
              value={state.contact}
              onChange={flow.setContact}
              onSubmit={flow.confirm}
            />
          )}

          {state.step === 'confirmation' && <Confirmation state={state} onClose={onClose} />}

          {state.step !== 'confirmation' && (
            <div className="mt-6">
              <BookingSummary state={state} />
            </div>
          )}
        </div>

        {state.step === 'contact' && (
          <div className="border-t border-border p-4">
            <Button type="submit" form="booking-contact-form" fullWidth size="lg">
              Confirmar agendamento
            </Button>
            <a
              href={whatsappFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 py-2 text-sm text-foreground-muted hover:text-foreground"
            >
              <MessageCircle size={15} />
              Prefiro confirmar pelo WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
