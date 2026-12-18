import { PageHero } from '../components/layout/PageHero'
import { Eyebrow } from '../components/ui/Badge'
import { RevealGroup, RevealText } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { OFFICIAL, SUPPORT_LINE, SUPPORT_LINE_HREF } from '../constants/site'
import { useLocale } from '../hooks/useLocale'

export function ApoioPage() {
  const { copy } = useLocale()
  const s = copy.support
  return (
    <>
      <PageHero
        eyebrow={s.eyebrow}
        title={s.title}
        lead={s.lead}
        source={OFFICIAL.support}
        visual={
          <div className="relative">
            <div className="overflow-hidden rounded-[28px] ring-1 ring-white/10">
              <img
                src="/photos/support-woman-900.webp"
                srcSet="/photos/support-woman-500.webp 500w, /photos/support-woman-900.webp 900w"
                sizes="(min-width: 1024px) 480px, 100vw"
                alt=""
                className="aspect-[4/3] w-full object-cover sm:aspect-square"
              />
            </div>
            <a
              href={SUPPORT_LINE_HREF}
              className="press absolute right-4 -bottom-6 left-4 rounded-[22px] bg-white p-5 text-abyss shadow-[0_24px_50px_-20px_rgb(0_14_35/0.7)] sm:left-auto sm:w-[320px]"
            >
              <span className="block text-[13px] text-slate">{s.line} · 24/7</span>
              <span className="mt-1 block text-[26px] font-semibold tracking-[-0.02em] text-navy tabular">{SUPPORT_LINE}</span>
            </a>
          </div>
        }
      />
      <Section tone="light" source={OFFICIAL.support}>
        <div className="mb-12 max-w-[720px]">
          <Eyebrow>{s.channelsEyebrow}</Eyebrow>
          <RevealText className="text-title font-semibold tracking-[-0.035em] text-navy">{s.channels}</RevealText>
        </div>
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.channelList.map((c, i) => (
            <div key={c.t} className={`lift rounded-[24px] p-6 ${i === 0 ? 'bg-navy text-white' : 'bg-paper'}`}>
              <h3 className={`text-[19px] font-semibold tracking-[-0.015em] ${i === 0 ? '' : 'text-navy'}`}>{c.t}</h3>
              <p className={`mt-1.5 text-[15px] leading-snug ${i === 0 ? 'text-haze' : 'text-slate'}`}>{c.d}</p>
              {i < 2 && (
                <a href={SUPPORT_LINE_HREF} className={`mt-4 inline-block text-[15px] font-medium tabular ${i === 0 ? 'text-sky' : 'text-sky-ink'}`}>
                  {SUPPORT_LINE}
                </a>
              )}
            </div>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="paper" source={OFFICIAL.complaints}>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Eyebrow>{s.complaints}</Eyebrow>
            <RevealText className="max-w-[16ch] text-title font-semibold tracking-[-0.035em] text-navy">{s.complaintsTitle}</RevealText>
            <p className="mt-5 max-w-[44ch] text-[17px] leading-relaxed text-slate">{s.complaintsChannels}</p>
          </div>
          <div>
            <RevealGroup className="grid gap-px overflow-hidden rounded-[24px] bg-mist sm:grid-cols-3">
              {s.deadlines.map((d) => (
                <div key={d.k} className="bg-white p-6">
                  <p className="text-[34px] leading-none font-semibold tracking-[-0.04em] text-navy tabular">{d.k}</p>
                  <p className="mt-2 text-[14.5px] leading-snug text-slate">{d.v}</p>
                </div>
              ))}
            </RevealGroup>
            <p className="mt-3 text-[13px] text-slate">{s.deadlinesNote}</p>
            <p className="mt-6 max-w-[60ch] text-[16px] leading-relaxed text-slate">{s.complaintsBody}</p>
            <a
              href={OFFICIAL.branches}
              target="_blank"
              rel="noreferrer noopener"
              className="press group mt-8 flex items-center justify-between rounded-[24px] bg-white p-6 ring-1 ring-mist"
            >
              <span>
                <span className="block text-[19px] font-semibold tracking-[-0.015em] text-navy">{s.branches}</span>
                <span className="mt-1 block text-[14.5px] text-slate">{s.branchesBody}</span>
              </span>
              <span className="text-sky-ink transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>
      </Section>
    </>
  )
}
