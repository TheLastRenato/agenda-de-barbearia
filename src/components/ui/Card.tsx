import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
  selected?: boolean
}

export function Card({ interactive, selected, className = '', children, ...rest }: CardProps) {
  return (
    <div
      className={[
        'rounded-[var(--radius-card)] border bg-surface p-6',
        'shadow-[var(--shadow-card)] transition-all duration-200',
        selected ? 'border-accent ring-1 ring-accent' : 'border-border',
        interactive ? 'cursor-pointer hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </div>
  )
}
