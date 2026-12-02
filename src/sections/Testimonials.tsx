import { testimonials } from '../data/testimonials'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'

export function Testimonials() {
  return (
    <section className="bg-surface-sunken/40 py-20 md:py-24">
      <div className="container-page">
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.id}>
              <p className="text-[0.9375rem] leading-relaxed text-foreground">
                “{t.quote}”
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-foreground-muted">{t.authorName}</span>
                {t.isPlaceholder && <Badge tone="placeholder">Placeholder</Badge>}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
