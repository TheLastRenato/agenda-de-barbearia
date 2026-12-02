import type { FaqItem } from '../types'

/**
 * Respostas marcadas como placeholder onde não há política real
 * confirmada. Ajustar conforme regras reais da barbearia.
 */
export const faqItems: FaqItem[] = [
  {
    id: 'faq-agendamento',
    question: 'Preciso agendar horário?',
    answer: 'Recomendamos agendar para garantir seu horário, principalmente em fins de tarde e sábados. Você pode agendar pelo site ou diretamente pelo WhatsApp.',
  },
  {
    id: 'faq-escolher-barbeiro',
    question: 'Posso escolher o barbeiro?',
    answer: 'Sim. No agendamento você escolhe o profissional de sua preferência ou deixa em aberto para o primeiro horário disponível.',
  },
  {
    id: 'faq-duracao',
    question: 'Quanto tempo dura o corte?',
    answer: 'Um corte simples leva em média 40 minutos. O combo corte + barba costuma levar cerca de 70 minutos. (Placeholder — confirmar tempos reais.)',
  },
  {
    id: 'faq-sem-hora-marcada',
    question: 'Vocês atendem sem horário marcado?',
    answer: 'Atendemos por ordem de chegada quando há disponibilidade, mas para evitar espera recomendamos agendar. (Placeholder — confirmar política real.)',
  },
  {
    id: 'faq-localizacao',
    question: 'Onde a barbearia fica?',
    answer: 'Estamos localizados no centro de Jundiaí – SP. Veja o endereço completo e como chegar na seção de localização.',
  },
  {
    id: 'faq-pagamento',
    question: 'Quais formas de pagamento são aceitas?',
    answer: 'Aceitamos cartão de crédito, débito, PIX e dinheiro. (Placeholder — confirmar formas reais aceitas.)',
  },
  {
    id: 'faq-cancelamento',
    question: 'Posso cancelar ou remarcar meu horário?',
    answer: 'Sim, entre em contato pelo WhatsApp com antecedência para remarcar ou cancelar seu horário sem custo. (Placeholder — confirmar política real.)',
  },
  {
    id: 'faq-criancas',
    question: 'Vocês atendem crianças?',
    answer: 'Sim, atendemos crianças a partir de determinada idade. (Placeholder — confirmar política e faixa etária real.)',
  },
]
