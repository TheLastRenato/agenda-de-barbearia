import type { Service } from '../types'

/**
 * DADOS FICTÍCIOS — preços e durações são placeholders.
 * Substituir pelos valores reais praticados pela barbearia.
 */
export const services: Service[] = [
  {
    id: 'corte-masculino',
    name: 'Corte masculino',
    description: 'Corte na tesoura ou máquina, com acabamento personalizado ao seu estilo.',
    durationMinutes: 40,
    price: 45,
    isPlaceholder: true,
    featured: true,
  },
  {
    id: 'corte-barba',
    name: 'Corte + barba',
    description: 'O combo completo: corte e barba desenhada, com toalha quente e acabamento à navalha.',
    durationMinutes: 70,
    price: 75,
    isPlaceholder: true,
    featured: true,
  },
  {
    id: 'barba',
    name: 'Barba',
    description: 'Modelagem completa da barba, com toalha quente e produtos de finalização.',
    durationMinutes: 30,
    price: 40,
    isPlaceholder: true,
  },
  {
    id: 'acabamento',
    name: 'Acabamento',
    description: 'Retoque de contorno e nuca entre um corte e outro.',
    durationMinutes: 20,
    price: 25,
    isPlaceholder: true,
  },
  {
    id: 'sobrancelha',
    name: 'Sobrancelha',
    description: 'Design de sobrancelha na navalha ou pinça.',
    durationMinutes: 15,
    price: 20,
    isPlaceholder: true,
  },
  {
    id: 'pigmentacao',
    name: 'Pigmentação',
    description: 'Pigmentação de barba ou cabelo para uniformizar falhas e realçar o contorno.',
    durationMinutes: 45,
    price: 60,
    isPlaceholder: true,
  },
  {
    id: 'platinado',
    name: 'Platinado',
    description: 'Descoloração completa com tonalização, do jeito que você imaginou.',
    durationMinutes: 120,
    price: 150,
    isPlaceholder: true,
  },
]
