import { Star } from 'lucide-react'
import { businessInfo } from '../data/business'
import { Badge } from '../components/ui/Badge'

export function SocialProof() {
  const { rating } = businessInfo

  return (
    <section className="border-b border-border bg-background">
      <div className="container-page flex flex-col items-center gap-3 py-10 text-center md:py-12">
        <div className="flex items-center gap-1 text-accent">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <p className="text-lg text-foreground">
          <span className="font-medium">{rating.average.toFixed(1)}/5</span>{' '}
          <span className="text-foreground-muted">
            · +{rating.count} avaliações
          </span>
        </p>
        <p className="max-w-sm text-sm text-foreground-muted">
          Clientes que voltam porque confiam no resultado, corte após corte.
        </p>
        {rating.isPlaceholder && (
          <Badge tone="placeholder">Dados de avaliação — placeholder</Badge>
        )}
      </div>
    </section>
  )
}
