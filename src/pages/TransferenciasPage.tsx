import { TransferFlight } from '../components/illustrations/Scenes'
import { Icon } from '../components/ui/Icon'
import { PageHero } from '../components/layout/PageHero'
import { Eyebrow } from '../components/ui/Badge'
import { Arrow, ConceptAction } from '../components/ui/Button'
import { RevealGroup, RevealText } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { OFFICIAL } from '../constants/site'
import { useLocale } from '../hooks/useLocale'

export function TransferenciasPage() {
  const { copy } = useLocale()
  const t = copy.transfers

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.lead}
        source={OFFICIAL.kwikNews}
        actions={
          <ConceptAction action="KWiK" href={OFFICIAL.directoLogin}>
            {copy.directo.enter} <Arrow />
          </ConceptAction>
        }
        visual={
          <div className="rounded-[28px] bg-[linear-gradient(180deg,#F4F8FD,#E2ECF8)] p-2 sm:p-4">
            <TransferFlight className="w-full" />
          </div>
        }
      />

      <Section tone="light" source={OFFICIAL.kwikNews}>
        <div className="mb-12 max-w-[720px]">
          <Eyebrow>{t.howEyebrow}</Eyebrow>
          <RevealText className="text-title font-semibold tracking-[-0.035em] text-navy">{t.how}</RevealText>
        </div>
        <RevealGroup as="ol" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((s, i) => (
            <li key={s.title} className="relative overflow-hidden rounded-[28px] bg-paper p-7">
              <span className="block text-[64px] leading-none font-semibold tracking-[-0.05em] text-sky/30 tabular" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-6 text-[21px] font-semibold tracking-[-0.02em] text-navy">{s.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-slate">{s.body}</p>
            </li>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="navy" source={OFFICIAL.kwikNews}>
        <RevealGroup className="grid gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-3">
          {t.facts.map((f) => (
            <div key={f.k} className="bg-[#04163a] p-8 sm:p-10">
              <p className="text-[clamp(2rem,1.2rem+2vw,3.2rem)] leading-none font-semibold tracking-[-0.04em] text-sky">{f.k}</p>
              <p className="mt-3 text-[16px] text-haze">{f.v}</p>
            </div>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="paper" source={OFFICIAL.directo}>
        <div className="mb-10 max-w-[720px]">
          <Eyebrow>{t.typesEyebrow}</Eyebrow>
          <RevealText className="text-title font-semibold tracking-[-0.035em] text-navy">{t.types}</RevealText>
        </div>
        <RevealGroup className="grid gap-3 sm:grid-cols-2">
          {copy.directo.screens.types.map((ty, i) => (
            <div key={ty.t} className={`lift flex items-start gap-4 rounded-[24px] p-6 ${i === 0 ? 'bg-navy text-white' : 'bg-white ring-1 ring-mist'}`}>
              <span className={`grid size-11 shrink-0 place-items-center rounded-[14px] ${i === 0 ? 'bg-sky text-abyss' : 'bg-sky-100 text-sky-ink'}`}>
                <Icon name={i === 0 ? 'bolt' : i === 3 ? 'arrow' : 'bank'} size={20} />
              </span>
              <div>
                <h3 className={`flex items-center gap-2 text-[19px] font-semibold tracking-[-0.015em] ${i === 0 ? '' : 'text-navy'}`}>
                  {ty.t}
                  {ty.badge && <span className="rounded-full bg-sky px-2 py-0.5 text-[11px] font-semibold text-abyss">{ty.badge}</span>}
                </h3>
                <p className={`mt-1 text-[15px] leading-snug ${i === 0 ? 'text-haze' : 'text-slate'}`}>{ty.d}</p>
              </div>
            </div>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="light" source={OFFICIAL.emisKwik}>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>{t.whoEyebrow}</Eyebrow>
            <RevealText className="max-w-[18ch] text-[clamp(1.9rem,1rem+2.4vw,3rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-navy">{t.who}</RevealText>
            <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-slate">{t.whoBody}</p>
          </div>
          <div className="space-y-4">
            <p className="rounded-[22px] bg-amber/15 p-5 text-[15.5px] leading-relaxed text-[#6b4700]">{t.notFound}</p>
            <div className="rounded-[22px] bg-white p-6 ring-1 ring-mist">
              <h3 className="text-[19px] font-semibold text-navy">{t.other}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-slate">{t.otherBody}</p>
              <a href={OFFICIAL.businessTransfers} target="_blank" rel="noreferrer noopener" className="link-draw mt-4 inline-block text-[14px] font-medium text-sky-ink">
                bancobai.ao ↗
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
