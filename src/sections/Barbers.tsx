import { barbers } from '../data/barbers'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Card } from '../components/ui/Card'
import { PlaceholderImage } from '../components/ui/PlaceholderImage'
import { Button } from '../components/ui/Button'
import type { Barber } from '../types'

interface BarbersProps {
  onSelectBarber: (barber: Barber) => void
}

export function Barbers({ onSelectBarber }: BarbersProps) {
  return (
    <section id="barbeiros" className="bg-surface-sunken/40 py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          title="Quem vai cuidar do seu corte"
          description="Cada barbeiro tem seu próprio estilo. Escolha o profissional com quem você tem mais afinidade."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {barbers.map((barber) => (
            <Card key={barber.id} className="flex flex-col overflow-hidden p-0">
              <PlaceholderImage label={barber.name} variant="portrait" />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg text-foreground">{barber.name}</h3>
                <p className="text-sm text-foreground-muted">{barber.role}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {barber.specialties.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-background px-2.5 py-1 text-xs text-foreground-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground-muted">
                  {barber.bio}
                </p>
                <Button
                  variant="outline"
                  className="mt-5"
                  fullWidth
                  onClick={() => onSelectBarber(barber)}
                >
                  Agendar com {barber.name.split(' ')[0]}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
