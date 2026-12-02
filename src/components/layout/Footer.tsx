import { Camera } from 'lucide-react'
import { businessInfo } from '../../data/business'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-primary pb-20 text-primary-foreground md:pb-0">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-xl">{businessInfo.name}</p>
          <p className="mt-3 max-w-xs text-sm text-primary-foreground/70">
            Corte, barba e cuidado com hora marcada em Jundiaí — SP.
          </p>
        </div>

        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primary-foreground/50">
            Endereço
          </p>
          <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">
            {businessInfo.address.street}
            <br />
            {businessInfo.address.neighborhood}, {businessInfo.address.city} – {businessInfo.address.state}
          </p>
        </div>

        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-primary-foreground/50">
            Contato
          </p>
          <p className="mt-3 text-sm text-primary-foreground/80">{businessInfo.phoneDisplay}</p>
          <a
            href={`https://instagram.com/${businessInfo.instagramHandle.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground"
          >
            <Camera size={16} />
            {businessInfo.instagramHandle}
          </a>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 py-5">
        <p className="container-page text-xs text-primary-foreground/50">
          © {year} {businessInfo.name}. Protótipo de portfólio — dados fictícios.
        </p>
      </div>
    </footer>
  )
}
