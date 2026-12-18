import { PageHero } from '../components/layout/PageHero'
import { RevealGroup } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { BUSINESS } from '../constants/products'
import { OFFICIAL } from '../constants/site'
import { useLocale } from '../hooks/useLocale'

export function EmpresasPage() {
  const { copy, locale } = useLocale()
  const b = copy.business
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} lead={b.lead} source={OFFICIAL.business} skeleton />
      <Section tone="light" source={OFFICIAL.business}>
        <RevealGroup className="grid gap-4 md:grid-cols-2">
          {BUSINESS.map((g) => (
            <div key={g.id} className="rounded-[28px] bg-paper p-6 sm:p-8">
              <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-navy">{g.title[locale]}</h2>
              <ul className="mt-4 divide-y divide-mist">
                {g.items.map((i) => (
                  <li key={i.source}>
                    <a href={i.source} target="_blank" rel="noreferrer noopener" className="group flex items-center justify-between gap-4 py-3.5 text-[15.5px] text-abyss">
                      {i.name[locale]}
                      <span className="text-sky-ink transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </RevealGroup>
      </Section>
    </>
  )
}
