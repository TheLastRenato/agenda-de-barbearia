import type { Testimonial } from '../types'

/**
 * DADOS FICTÍCIOS — depoimentos demonstrativos.
 * Substituir por avaliações reais (Google, Instagram) antes de publicar.
 */
export const testimonials: Testimonial[] = [
  {
    id: 'depoimento-1',
    authorName: 'Cliente há 2 anos',
    quote: 'Virei cliente fixo. Atendimento pontual e o resultado é sempre consistente, corte após corte.',
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: 'depoimento-2',
    authorName: 'Cliente novo',
    quote: 'Agendei pelo site em menos de um minuto e não esperei nem cinco minutos para ser atendido.',
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: 'depoimento-3',
    authorName: 'Cliente há 6 meses',
    quote: 'Ambiente agradável, equipe atenciosa. Recomendo para quem quer sair diferente.',
    rating: 5,
    isPlaceholder: true,
  },
]
