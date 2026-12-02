import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { forwardRef } from 'react'

type ButtonVariant = 'primary' | 'accent' | 'outline' | 'ghost'
type ButtonSize = 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  fullWidth?: boolean
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-primary-foreground hover:bg-primary-hover',
  accent:
    'bg-accent text-accent-foreground hover:bg-accent-hover',
  outline:
    'bg-transparent text-foreground border border-border hover:border-foreground/40 hover:bg-surface',
  ghost:
    'bg-transparent text-foreground hover:bg-surface-sunken/60',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'h-11 px-5 text-[0.9375rem]',
  lg: 'h-[3.25rem] px-7 text-base',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', icon, fullWidth, className = '', children, ...rest }, ref) => {
    return (
      <button
        ref={ref}
        className={[
          'inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)]',
          'font-medium transition-all duration-200 ease-out',
          'active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none',
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          fullWidth ? 'w-full' : '',
          className,
        ].join(' ')}
        {...rest}
      >
        {icon}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
