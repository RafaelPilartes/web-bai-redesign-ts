import { Padlock } from '../components/illustrations/Scenes'
import { ScamCheck } from '../components/illustrations/ScamCheck'
import { PageHero } from '../components/layout/PageHero'
import { Eyebrow } from '../components/ui/Badge'
import { Icon } from '../components/ui/Icon'
import { RevealGroup, RevealText } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { OFFICIAL, SUPPORT_LINE, SUPPORT_LINE_HREF } from '../constants/site'
import { useLocale } from '../hooks/useLocale'

const H2 = 'text-title font-semibold tracking-[-0.035em]'

export function SegurancaPage() {
  const { copy } = useLocale()
  const s = copy.security
  return (
    <>
      <PageHero
        eyebrow={s.eyebrow}
        title={s.title}
        lead={s.lead}
        source={OFFICIAL.security}
        visual={
          <div className="rounded-[28px] bg-white p-3 sm:p-6">
            <Padlock className="mx-auto w-full max-w-[460px]" />
          </div>
        }
      />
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

      <Section tone="navy" source={OFFICIAL.directo}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <Eyebrow tone="dark">{s.appEyebrow}</Eyebrow>
            <RevealText className={`max-w-[18ch] ${H2}`}>{s.app}</RevealText>
          </div>
          <RevealGroup className="grid gap-3">
            {s.appList.map((a, i) => (
              <div key={a.t} className="flex gap-4 rounded-[24px] bg-white/[0.06] p-6 ring-1 ring-white/10 ring-inset">
                <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-sky text-abyss">
                  <Icon name={i === 0 ? 'shield' : 'phone'} size={20} />
                </span>
                <div>
                  <h3 className="text-[19px] font-semibold">{a.t}</h3>
                  <p className="mt-1 text-[15.5px] leading-snug text-haze">{a.d}</p>
                </div>
              </div>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Section tone="paper" source={OFFICIAL.security}>
        <div className="mb-12 max-w-[720px]">
          <Eyebrow>{s.habitsEyebrow}</Eyebrow>
          <RevealText className={`text-navy ${H2}`}>{s.habits}</RevealText>
        </div>
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.habitList.map((h) => (
            <div key={h.t} className="lift rounded-[24px] bg-white p-6 ring-1 ring-mist">
              <span className="grid size-9 place-items-center rounded-full bg-sky-100 text-sky-ink">
                <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="m2.5 6.2 2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.015em] text-navy">{h.t}</h3>
              <p className="mt-1.5 text-[15px] leading-snug text-slate">{h.d}</p>
            </div>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="light" source={OFFICIAL.security}>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>{s.glossaryEyebrow}</Eyebrow>
            <RevealText className={`max-w-[14ch] text-navy ${H2}`}>{s.glossary}</RevealText>
            <p className="mt-5 max-w-[40ch] text-[16px] leading-relaxed text-slate">{s.glossaryNote}</p>
          </div>
          <dl className="divide-y divide-mist border-y border-mist">
            {s.terms.map((t) => (
              <div key={t.t} className="grid gap-1 py-5 sm:grid-cols-[180px_1fr] sm:gap-6">
                <dt className="text-[20px] font-semibold tracking-[-0.02em] text-navy">{t.t}</dt>
                <dd className="text-[16px] leading-relaxed text-slate">{t.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </>
  )
}
