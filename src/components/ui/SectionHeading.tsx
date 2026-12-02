interface SectionHeadingProps {
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-xl'}>
      <h2 className="text-3xl md:text-4xl text-foreground text-balance">{title}</h2>
      {description && (
        <p className="mt-3 text-foreground-muted text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}
