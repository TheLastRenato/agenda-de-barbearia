import type { Barber, BookingState, Service } from '../types'
import { businessInfo } from '../data/business'
import { formatDateDisplay } from './date'

interface WhatsAppMessageParams {
  service?: Service | null
  barber?: Barber | null
  date?: string | null
  time?: string | null
}

/**
 * Monta a mensagem estruturada que será enviada via WhatsApp,
 * preenchendo apenas os campos que já foram escolhidos pelo usuário.
 */
export function buildWhatsAppMessage(params: WhatsAppMessageParams = {}): string {
  const { service, barber, date, time } = params
  const lines = ['Olá! Gostaria de agendar um horário.']

  if (service) lines.push(`Serviço: ${service.name}`)
  if (barber) lines.push(`Barbeiro: ${barber.name}`)
  if (date) lines.push(`Data: ${formatDateDisplay(date)}`)
  if (time) lines.push(`Horário: ${time}`)

  return lines.join('\n')
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${businessInfo.whatsappNumber}?text=${encoded}`
}

export function buildWhatsAppUrlFromBooking(state: Partial<BookingState>): string {
  const message = buildWhatsAppMessage({
    service: state.service,
    barber: state.barber,
    date: state.date,
    time: state.time,
  })
  return buildWhatsAppUrl(message)
}
