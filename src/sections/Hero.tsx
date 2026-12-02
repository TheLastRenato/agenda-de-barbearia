import { MapPin, MessageCircle } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { buildWhatsAppUrl } from '../lib/whatsapp'

interface HeroProps {
  onBookClick: () => void
}

export function Hero({ onBookClick }: HeroProps) {
  const whatsappUrl = buildWhatsAppUrl('Olá! Gostaria de agendar um horário na barbearia.')

  return (
    <section id="top" className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="container-page grid gap-10 py-20 md:grid-cols-2 md:gap-8 md:py-28 lg:py-32">
        <div className="flex flex-col justify-center">
          <div className="inline-flex w-fit items-center gap-1.5 text-sm text-primary-foreground/70">
            <MapPin size={15} />
            Jundiaí — SP
          </div>

          <h1 className="mt-5 text-[2.5rem] leading-[1.05] text-balance md:text-6xl">
            Um corte bem-feito muda o resto do seu dia.
          </h1>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-primary-foreground/80">
            Agende em menos de um minuto, escolha seu barbeiro e chegue sabendo
            exatamente o que vai levar — sem espera, sem surpresa no preço.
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

        <div className="relative hidden items-center justify-center md:flex">
          <HeroMark />
        </div>
      </div>
    </section>
  )
}

/**
 * Elemento visual característico do Hero: uma composição tipográfica
 * geométrica que substitui a navalha/tesoura clichê, mantendo o
 * caráter "barbearia" através da forma circular (espelho/estação de
 * corte) sem recorrer a ícones literais do setor.
 */
function HeroMark() {
  return (
    <div className="relative flex h-80 w-80 items-center justify-center rounded-full border border-primary-foreground/15 lg:h-96 lg:w-96">
      <div className="absolute inset-6 rounded-full border border-primary-foreground/10" />
      <div className="absolute inset-12 rounded-full border border-accent/40" />
      <span className="font-display text-6xl text-primary-foreground/90 lg:text-7xl">
        BN
      </span>
    </div>
  )
}
