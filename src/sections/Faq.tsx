import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqItems } from '../data/faq'
import { SectionHeading } from '../components/ui/SectionHeading'

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null)

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-page max-w-2xl">
        <SectionHeading title="Perguntas frequentes" align="left" />

        <div className="mt-8 divide-y divide-border border-t border-b border-border">
          {faqItems.map((item) => {
            const isOpen = openId === item.id
            return (
              <div key={item.id}>
                <button
                  className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                >
                  <span className="text-[0.9375rem] font-medium text-foreground">
                    {item.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={[
                      'shrink-0 text-foreground-muted transition-transform duration-200',
                      isOpen ? 'rotate-180' : '',
                    ].join(' ')}
                  />
                </button>
                {isOpen && (
                  <div id={`faq-panel-${item.id}`} className="pb-4 pr-8">
                    <p className="text-sm leading-relaxed text-foreground-muted">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
