const PILLARS = [
  {
    title: 'Ambiente',
    description: 'Espaço pensado para você desacelerar, mesmo numa pausa curta do dia.',
  },
  {
    title: 'Atendimento',
    description: 'Cada corte começa com uma conversa sobre o que você realmente quer.',
  },
  {
    title: 'Cuidado',
    description: 'Produtos e técnicas escolhidos para durar além do dia da visita.',
  },
]

export function Experience() {
  return (
    <section className="bg-primary py-20 text-primary-foreground md:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <h2 className="text-3xl text-balance md:text-4xl">
            Mais que um corte.
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-primary-foreground/75">
            Um bom corte dura algumas semanas. A forma como você é tratado enquanto
            isso é o que faz alguém voltar.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="border-t border-primary-foreground/20 pt-5">
              <h3 className="text-lg text-primary-foreground">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
