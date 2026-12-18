import { KwikFlow } from '../components/illustrations/KwikFlow'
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
        visual={<KwikFlow className="w-full" />}
      />

      <Section tone="light" source={OFFICIAL.kwikNews}>
        <div className="mb-12 max-w-[720px]">
          <Eyebrow>{t.howEyebrow}</Eyebrow>
          <RevealText className="text-title font-semibold tracking-[-0.035em] text-navy">{t.how}</RevealText>
        </div>
        <RevealGroup as="ol" className="grid gap-4 md:grid-cols-3">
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

      <Section tone="tinted" source={OFFICIAL.kwikNews}>
        <RevealGroup className="grid gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-3">
          {t.facts.map((f) => (
            <div key={f.k} className="bg-[color-mix(in_oklab,var(--tint)_88%,white)] p-8 sm:p-10">
              <p className="text-[clamp(2rem,1.2rem+2vw,3.2rem)] leading-none font-semibold tracking-[-0.04em] text-sky">{f.k}</p>
              <p className="mt-3 text-[16px] text-haze">{f.v}</p>
            </div>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="paper" source={OFFICIAL.emisKwik}>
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
