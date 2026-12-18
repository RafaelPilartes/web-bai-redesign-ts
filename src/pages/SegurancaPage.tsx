import { ScamCheck } from '../components/illustrations/ScamCheck'
import { PageHero } from '../components/layout/PageHero'
import { RevealGroup } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { OFFICIAL, SUPPORT_LINE, SUPPORT_LINE_HREF } from '../constants/site'
import { useLocale } from '../hooks/useLocale'

export function SegurancaPage() {
  const { copy } = useLocale()
  const s = copy.security
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lead={s.lead} source={OFFICIAL.security} skeleton />
      <Section tone="light" source={OFFICIAL.security}>
        <RevealGroup className="grid gap-4 md:grid-cols-3">
          {s.rules.map((r, i) => (
            <div key={r.title} className="rounded-[28px] bg-paper p-7">
              <span className="grid size-10 place-items-center rounded-full bg-amber text-[15px] font-semibold text-abyss">{i + 1}</span>
              <h2 className="mt-6 text-[21px] font-semibold tracking-[-0.02em] text-navy">{r.title}</h2>
              <p className="mt-2 text-[15.5px] leading-relaxed text-slate">{r.body}</p>
            </div>
          ))}
        </RevealGroup>
        <div className="mt-16">
          <ScamCheck />
        </div>
        <p className="mt-12 text-[16px] text-slate">
          {s.report}{' '}
          <a href={SUPPORT_LINE_HREF} className="font-medium text-navy tabular">
            {SUPPORT_LINE}
          </a>
        </p>
      </Section>
    </>
  )
}
