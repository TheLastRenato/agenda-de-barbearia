import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '../ui/Button'
import { businessInfo } from '../../data/business'

const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Barbeiros', href: '#barbeiros' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Localização', href: '#localizacao' },
]

interface HeaderProps {
  onBookClick: () => void
}

export function Header({ onBookClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = () => setIsMenuOpen(false)

  return (
    <header
      className={[
        'sticky top-0 z-40 transition-colors duration-300',
        isScrolled ? 'bg-background/90 backdrop-blur border-b border-border' : 'bg-transparent',
      ].join(' ')}
    >
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="font-display text-xl text-foreground md:text-2xl">
          {businessInfo.name}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-foreground-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button variant="accent" onClick={onBookClick}>
            Agendar horário
          </Button>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-md text-foreground md:hidden"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((v) => !v)}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="container-page flex flex-col gap-1 py-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="rounded-md px-2 py-3 text-base text-foreground-muted hover:bg-surface-sunken/60 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <div className="px-2 pt-2 pb-1">
              <Button
                variant="accent"
                fullWidth
                onClick={() => {
                  handleNavClick()
                  onBookClick()
                }}
              >
                Agendar horário
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
