import { Clock } from 'lucide-react'
import { services } from '../data/services'
import { formatCurrency, formatDuration } from '../lib/format'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Card } from '../components/ui/Card'
import type { Service } from '../types'

interface ServicesProps {
  onSelectService: (service: Service) => void
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="servicos" className="bg-background py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          title="Serviços"
          description="Preços de referência — confirme valores atualizados diretamente com a barbearia."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.id}
              interactive
              onClick={() => onSelectService(service)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onSelectService(service)
              }}
              aria-label={`Agendar ${service.name}`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg text-foreground">{service.name}</h3>
                <span className="whitespace-nowrap font-display text-xl text-accent">
                  {formatCurrency(service.price)}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                {service.description}
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs text-foreground-muted">
                <Clock size={14} />
                {formatDuration(service.durationMinutes)}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
