import { CalendarCheck, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl } from '../../lib/whatsapp'

interface StickyMobileBarProps {
  onBookClick: () => void
}

export function StickyMobileBar({ onBookClick }: StickyMobileBarProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de agendar um horário na barbearia.'
  )

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-2 gap-2 p-3">
        <button
          onClick={onBookClick}
          className="flex h-12 items-center justify-center gap-2 rounded-[var(--radius-button)] bg-accent text-sm font-medium text-accent-foreground transition-transform active:scale-[0.98]"
        >
          <CalendarCheck size={18} />
          Agendar
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2 rounded-[var(--radius-button)] border border-border bg-surface text-sm font-medium text-foreground transition-transform active:scale-[0.98]"
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>
      </div>
    </div>
  )
}
