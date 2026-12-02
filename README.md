# Barbearia Norte — Protótipo de Site

Protótipo comercial de um site para barbearia local (Jundiaí — SP), construído como case de portfólio. Mobile-first, com sistema de agendamento simulado e integração com WhatsApp.

> **Todo o conteúdo (nome, endereço, preços, barbeiros, avaliações, fotos) é fictício/placeholder.** Antes de publicar, substitua pelos dados reais — veja a seção "O que substituir antes de publicar" abaixo.

## Rodando o projeto

```bash
npm install
npm run dev       # ambiente de desenvolvimento
npm run build     # build de produção em /dist
npm run preview   # servir o build de produção localmente
```

Requer Node.js 20.19+ ou 22.12+.

## Stack

React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion (disponível, uso pontual) + Lucide Icons.

## Estrutura

```
src/
├── components/
│   ├── ui/          # átomos: Button, Card, Badge, SectionHeading, PlaceholderImage
│   └── layout/       # Header, Footer, StickyMobileBar
├── sections/         # blocos da homepage (Hero, Services, Barbers, Gallery...)
├── features/
│   └── booking/       # sistema de agendamento isolado (wizard de 5 passos)
├── data/             # mocks tipados: services.ts, barbers.ts, testimonials.ts, gallery.ts, faq.ts, business.ts
├── types/            # interfaces TypeScript compartilhadas
├── hooks/            # hooks genéricos (useScrollReveal, useMediaQuery)
└── lib/              # funções puras (WhatsApp, datas, formatação, disponibilidade simulada)
```

## O que substituir antes de publicar

Todos os arquivos em `src/data/` têm comentários `DADOS FICTÍCIOS` no topo. Resumo do que precisa de dados reais:

| Arquivo | Substituir |
|---|---|
| `data/business.ts` | Nome, endereço, telefone, WhatsApp, Instagram, horário de funcionamento, estacionamento |
| `data/services.ts` | Preços e durações reais de cada serviço |
| `data/barbers.ts` | Nomes, especialidades e fotos reais dos profissionais |
| `data/testimonials.ts` | Depoimentos e avaliações reais (ex: exportados do Google) |
| `data/gallery.ts` / componente `PlaceholderImage` | Fotos reais do ambiente e de cortes (com autorização de uso de imagem) |
| `data/faq.ts` | Respostas marcadas como placeholder (política de cancelamento, atendimento infantil etc.) |
| `index.html` | Meta tags, URL canônica, Schema.org `BarberShop` com dados reais |

## Sistema de agendamento

Fluxo simulado localmente (sem backend) em `src/features/booking/`. A disponibilidade de horários (`src/lib/mockAvailability.ts`) é gerada de forma determinística — pronta para ser trocada por uma chamada de API real sem alterar os componentes que a consomem. O fluxo também alimenta o gerador de mensagem do WhatsApp (`src/lib/whatsapp.ts`), então agendamento nativo e WhatsApp compartilham o mesmo estado.

## Evoluções futuras (arquitetura já preparada, não implementadas)

- Backend/API para agenda real, banco de dados, autenticação
- Painel administrativo (gerenciar barbeiros, bloquear horários, ver histórico)
- Integração real com Google Calendar / Google Maps
- Pagamentos, cupons, programa de fidelidade
- Analytics

## Notas de acessibilidade e performance

- Navegação por teclado e foco visível em toda a interface
- `prefers-reduced-motion` respeitado (animações e scroll suave desativados quando solicitado pelo sistema)
- Imagens (placeholders) com `aspect-ratio` fixo para evitar layout shift
- Sem dependências de UI pesadas; Tailwind remove CSS não utilizado no build
