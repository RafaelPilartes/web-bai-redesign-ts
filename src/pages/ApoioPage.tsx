import { PageHero } from '../components/layout/PageHero'
import { Section } from '../components/ui/Section'
import { OFFICIAL, SUPPORT_LINE, SUPPORT_LINE_HREF } from '../constants/site'
import { useLocale } from '../hooks/useLocale'

export function ApoioPage() {
  const { copy } = useLocale()
  const s = copy.support
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lead={s.lead} source={OFFICIAL.support} skeleton />
      <Section tone="light" source={OFFICIAL.complaints}>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-[28px] bg-navy p-7 text-white lg:col-span-1">
            <h2 className="text-[15px] text-haze">{s.line}</h2>
            <a href={SUPPORT_LINE_HREF} className="press mt-3 block text-[30px] font-medium tracking-[-0.02em] tabular">
              {SUPPORT_LINE}
            </a>
            <p className="mt-3 text-[14.5px] text-haze">{s.lineNote}</p>
          </div>
          <div className="rounded-[28px] bg-paper p-7 lg:col-span-2">
            <h2 className="text-[21px] font-semibold tracking-[-0.02em] text-navy">{s.complaints}</h2>
            <p className="mt-3 max-w-[64ch] text-[15.5px] leading-relaxed text-slate">{s.complaintsBody}</p>
            <a href={OFFICIAL.complaints} target="_blank" rel="noreferrer noopener" className="link-draw mt-4 inline-block text-[14px] font-medium text-sky-ink">
              bancobai.ao ↗
            </a>
          </div>
          <a href={OFFICIAL.branches} target="_blank" rel="noreferrer noopener" className="press group flex items-center justify-between rounded-[28px] bg-paper p-7 lg:col-span-3">
            <span className="text-[21px] font-semibold tracking-[-0.02em] text-navy">{s.branches}</span>
            <span className="text-sky-ink" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </Section>
    </>
  )
}
