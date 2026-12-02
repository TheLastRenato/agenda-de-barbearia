import type { BusinessInfo } from '../types'

/**
 * DADOS FICTÍCIOS — substituir por informações reais da barbearia
 * antes de qualquer publicação. Todos os campos marcados como
 * placeholder devem ser confirmados com o cliente.
 */
export const businessInfo: BusinessInfo = {
  name: 'Barbearia Norte',
  isPlaceholder: true,
  address: {
    street: 'Rua Placeholder, 123',
    neighborhood: 'Centro',
    city: 'Jundiaí',
    state: 'SP',
    zip: '13200-000',
  },
  phoneDisplay: '(11) 90000-0000',
  whatsappNumber: '5511900000000',
  instagramHandle: '@barbearianorte',
  hasParking: null,
  openingHours: [
    { label: 'Segunda a Sexta', hours: '09:00 – 20:00' },
    { label: 'Sábado', hours: '09:00 – 18:00' },
    { label: 'Domingo', hours: 'Fechado' },
  ],
  rating: {
    average: 4.9,
    count: 500,
    isPlaceholder: true,
  },
}
