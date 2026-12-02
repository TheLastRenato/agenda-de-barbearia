interface PlaceholderImageProps {
  label: string
  className?: string
  variant?: 'portrait' | 'square'
}

/**
 * Placeholder visual gerado (não é uma foto real). Usado no lugar de
 * imagens de banco de dados para evitar qualquer problema de direitos
 * autorais em conteúdo demonstrativo. Substituir por fotos reais da
 * barbearia antes da publicação.
 */
export function PlaceholderImage({ label, className = '', variant = 'square' }: PlaceholderImageProps) {
  const initials = label
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div
      className={[
        'relative flex items-center justify-center overflow-hidden bg-primary',
        variant === 'portrait' ? 'aspect-[3/4]' : 'aspect-square',
        className,
      ].join(' ')}
      role="img"
      aria-label={`Imagem placeholder: ${label}`}
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${label}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--color-primary-foreground)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="200" height="200" fill={`url(#grid-${label})`} />
      </svg>
      <span className="relative font-display text-3xl text-primary-foreground/70">
        {initials}
      </span>
      <span className="absolute bottom-2 right-2 rounded bg-primary-foreground/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-primary-foreground/60">
        placeholder
      </span>
    </div>
  )
}
