import { useState, type FormEvent } from 'react'
import type { ContactInfo } from '../../../types'

interface StepContactProps {
  value: ContactInfo
  onChange: (contact: ContactInfo) => void
  onSubmit: () => void
}

export function StepContact({ value, onChange, onSubmit }: StepContactProps) {
  const [touched, setTouched] = useState(false)

  const nameError = touched && value.name.trim().length < 2
  const phoneError = touched && value.phone.replace(/\D/g, '').length < 10

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setTouched(true)
    if (value.name.trim().length >= 2 && value.phone.replace(/\D/g, '').length >= 10) {
      onSubmit()
    }
  }

  return (
    <form id="booking-contact-form" onSubmit={handleSubmit} noValidate>
      <h3 className="text-xl text-foreground">Seus dados</h3>

      <div className="mt-4 space-y-4">
        <div>
          <label htmlFor="booking-name" className="text-sm text-foreground-muted">
            Nome completo
          </label>
          <input
            id="booking-name"
            type="text"
            value={value.name}
            onChange={(e) => onChange({ ...value, name: e.target.value })}
            className={[
              'mt-1.5 h-11 w-full rounded-[var(--radius-button)] border bg-surface px-3.5 text-[0.9375rem] text-foreground outline-none transition-colors',
              nameError ? 'border-red-500' : 'border-border focus:border-accent',
            ].join(' ')}
            aria-invalid={nameError}
            aria-describedby={nameError ? 'name-error' : undefined}
          />
          {nameError && (
            <p id="name-error" className="mt-1 text-xs text-red-600">
              Informe seu nome completo.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="booking-phone" className="text-sm text-foreground-muted">
            Telefone / WhatsApp
          </label>
          <input
            id="booking-phone"
            type="tel"
            inputMode="tel"
            placeholder="(11) 90000-0000"
            value={value.phone}
            onChange={(e) => onChange({ ...value, phone: e.target.value })}
            className={[
              'mt-1.5 h-11 w-full rounded-[var(--radius-button)] border bg-surface px-3.5 text-[0.9375rem] text-foreground outline-none transition-colors',
              phoneError ? 'border-red-500' : 'border-border focus:border-accent',
            ].join(' ')}
            aria-invalid={phoneError}
            aria-describedby={phoneError ? 'phone-error' : undefined}
          />
          {phoneError && (
            <p id="phone-error" className="mt-1 text-xs text-red-600">
              Informe um telefone válido com DDD.
            </p>
          )}
        </div>
      </div>

      <button type="submit" className="sr-only">
        Confirmar dados
      </button>
    </form>
  )
}
