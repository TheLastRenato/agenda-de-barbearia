import { CheckCircle2, MessageCircle } from 'lucide-react'
import type { BookingState } from '../../../types'
import { formatDateShort } from '../../../lib/date'
import { buildWhatsAppUrlFromBooking } from '../../../lib/whatsapp'
import { Button } from '../../../components/ui/Button'

interface ConfirmationProps {
  state: BookingState
  onClose: () => void
}

export function Confirmation({ state, onClose }: ConfirmationProps) {
  const whatsappUrl = buildWhatsAppUrlFromBooking(state)

  return (
    <div className="flex flex-col items-center py-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success/10">
        <CheckCircle2 className="text-success" size={30} />
      </div>

      <h3 className="mt-4 text-xl text-foreground">Horário reservado!</h3>
      <p className="mt-1.5 max-w-xs text-sm text-foreground-muted">
        {state.contact.name.split(' ')[0]}, seu horário está pré-reservado para{' '}
        {state.date && formatDateShort(state.date)} às {state.time}.
      </p>

      <div className="mt-5 w-full rounded-[var(--radius-card)] border border-dashed border-border bg-surface-sunken/40 p-3 text-left text-xs text-foreground-muted">
        Este é um protótipo — nenhuma reserva real foi criada. Numa versão em
        produção, este passo dispararia a confirmação junto à agenda real da
        barbearia.
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-button)] border border-border text-sm font-medium text-foreground transition-colors hover:bg-surface-sunken/60"
      >
        <MessageCircle size={16} />
        Confirmar também pelo WhatsApp
      </a>

      <Button variant="ghost" className="mt-2" fullWidth onClick={onClose}>
        Fechar
      </Button>
    </div>
  )
}
