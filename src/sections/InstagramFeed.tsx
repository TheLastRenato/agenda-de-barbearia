import { Camera } from 'lucide-react'
import { businessInfo } from '../data/business'
import { PlaceholderImage } from '../components/ui/PlaceholderImage'
import { Button } from '../components/ui/Button'

const FEED_ITEMS = ['Corte 1', 'Corte 2', 'Corte 3', 'Corte 4', 'Corte 5', 'Corte 6']

export function InstagramFeed() {
  const profileUrl = `https://instagram.com/${businessInfo.instagramHandle.replace('@', '')}`

  return (
    <section className="bg-surface-sunken/40 py-20 md:py-24">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl text-foreground md:text-4xl">Veja nossos últimos cortes</h2>
            <p className="mt-2 text-foreground-muted">{businessInfo.instagramHandle}</p>
          </div>
          <Button
            variant="outline"
            icon={<Camera size={16} />}
            onClick={() => window.open(profileUrl, '_blank', 'noopener,noreferrer')}
          >
            Seguir no Instagram
          </Button>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
          {FEED_ITEMS.map((item) => (
            <PlaceholderImage key={item} label={item} className="rounded-md" />
          ))}
        </div>
      </div>
    </section>
  )
}
