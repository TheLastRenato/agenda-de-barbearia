import { Car, Clock, MapPin, Navigation } from 'lucide-react'
import { businessInfo } from '../data/business'
import { Button } from '../components/ui/Button'
import { SectionHeading } from '../components/ui/SectionHeading'

export function Location() {
  const { address, openingHours, hasParking } = businessInfo
  const fullAddress = `${address.street}, ${address.neighborhood}, ${address.city} - ${address.state}`
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`

  return (
    <section id="localizacao" className="bg-background py-20 md:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading title="Onde estamos" />

          <div className="mt-6 space-y-5">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 shrink-0 text-accent" size={20} />
              <div>
                <p className="text-foreground">{address.street}</p>
                <p className="text-sm text-foreground-muted">
                  {address.neighborhood}, {address.city} – {address.state}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Clock className="mt-0.5 shrink-0 text-accent" size={20} />
              <div className="space-y-1">
                {openingHours.map((h) => (
                  <p key={h.label} className="text-sm text-foreground-muted">
                    <span className="text-foreground">{h.label}:</span> {h.hours}
                  </p>
                ))}
              </div>
            </div>

            {hasParking !== null && (
              <div className="flex gap-3">
                <Car className="mt-0.5 shrink-0 text-accent" size={20} />
                <p className="text-sm text-foreground-muted">
                  {hasParking ? 'Estacionamento disponível no local.' : 'Sem estacionamento próprio no local.'}
                </p>
              </div>
            )}
          </div>

          <Button
            variant="primary"
            className="mt-8"
            icon={<Navigation size={16} />}
            onClick={() => window.open(mapsUrl, '_blank', 'noopener,noreferrer')}
          >
            Como chegar
          </Button>
        </div>

        <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface-sunken">
          <div className="text-center">
            <MapPin className="mx-auto text-foreground-muted" size={28} />
            <p className="mt-2 text-sm text-foreground-muted">
              Mapa interativo — integração futura com Google Maps
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
