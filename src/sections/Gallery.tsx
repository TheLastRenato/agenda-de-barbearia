import { useMemo, useState } from 'react'
import { galleryItems } from '../data/gallery'
import { SectionHeading } from '../components/ui/SectionHeading'
import { PlaceholderImage } from '../components/ui/PlaceholderImage'
import type { GalleryCategory } from '../types'

const CATEGORIES: { value: GalleryCategory | 'todos'; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'corte', label: 'Cortes' },
  { value: 'barba', label: 'Barba' },
  { value: 'combo', label: 'Combos' },
  { value: 'ambiente', label: 'Ambiente' },
]

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | 'todos'>('todos')

  const filteredItems = useMemo(
    () =>
      activeCategory === 'todos'
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeCategory),
    [activeCategory]
  )

  return (
    <section id="galeria" className="bg-background py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          title="Galeria de cortes"
          description="Uma amostra do padrão de trabalho — substitua pelas fotos reais da barbearia."
        />

        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={[
                'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                activeCategory === cat.value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface-sunken/60 text-foreground-muted hover:text-foreground',
              ].join(' ')}
              aria-pressed={activeCategory === cat.value}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {filteredItems.map((item) => (
            <PlaceholderImage
              key={item.id}
              label={item.title}
              className="rounded-[var(--radius-card)]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
