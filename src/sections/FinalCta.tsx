import { MessageCircle } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { buildWhatsAppUrl } from '../lib/whatsapp'

interface FinalCtaProps {
  onBookClick: () => void
}

export function FinalCta({ onBookClick }: FinalCtaProps) {
  const whatsappUrl = buildWhatsAppUrl('Olá! Gostaria de agendar um horário na barbearia.')

  return (
    <section className="bg-primary py-20 text-primary-foreground md:py-28">
      <div className="container-page flex flex-col items-center text-center">
        <h2 className="max-w-lg text-3xl text-balance md:text-4xl">
          Pronto para renovar o visual?
        </h2>
        <p className="mt-3 max-w-sm text-primary-foreground/75">
          Leva menos de um minuto para escolher serviço, barbeiro e horário.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button variant="accent" size="lg" onClick={onBookClick}>
            Agendar horário
          </Button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[3.25rem] items-center justify-center gap-2 rounded-[var(--radius-button)] border border-primary-foreground/25 px-7 text-base font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            <MessageCircle size={18} />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
