import type { Barber } from '../types'

/**
 * DADOS FICTÍCIOS — nomes, fotos e especialidades são demonstrativos.
 * Substituir pelos profissionais reais da barbearia antes de publicar.
 */
export const barbers: Barber[] = [
  {
    id: 'barbeiro-1',
    name: 'João Almeida',
    role: 'Barbeiro sênior',
    specialties: ['Cortes clássicos', 'Barba desenhada'],
    bio: 'Mais de 10 anos de ofício, especialista em cortes de precisão e acabamento à navalha.',
    isPlaceholder: true,
  },
  {
    id: 'barbeiro-2',
    name: 'Rafael Souza',
    role: 'Barbeiro',
    specialties: ['Degradê', 'Platinado'],
    bio: 'Referência em degradês modernos e coloração, sempre atento às últimas tendências.',
    isPlaceholder: true,
  },
  {
    id: 'barbeiro-3',
    name: 'Lucas Ferreira',
    role: 'Barbeiro',
    specialties: ['Cortes texturizados', 'Pigmentação'],
    bio: 'Foco em cortes texturizados e cuidado com fios cacheados e crespos.',
    isPlaceholder: true,
  },
]
