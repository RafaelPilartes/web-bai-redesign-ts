import { PageHero } from '../components/layout/PageHero'
import { Container } from '../components/ui/Container'
import { ConceptNote } from '../components/ui/ConceptNote'
import { OFFICIAL } from '../constants/site'
import { useLocale } from '../hooks/useLocale'

const DOC_URL: Record<string, string> = { termos: OFFICIAL.terms, privacidade: OFFICIAL.privacy, cookies: OFFICIAL.cookies }

/** Plain-language summaries with key points and a link to each full official document. */
export function TermosPage() {
  const { copy } = useLocale()
  const t = copy.terms
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} source={OFFICIAL.termsPage} skeleton />
      <section className="bg-white">
        <Container className="grid gap-12 py-20 lg:grid-cols-[240px_1fr] lg:gap-20">
          <nav aria-label={t.toc} className="lg:sticky lg:top-[calc(var(--strip-h)+var(--header-h)+32px)] lg:self-start">
            <h2 className="text-[13px] font-medium tracking-[0.08em] text-slate uppercase">{t.toc}</h2>
            <ol className="mt-4 space-y-2 text-[15px]">
              {t.docs.map((d, i) => (
                <li key={d.id}>
                  <a href={`#${d.id}`} className="link-draw text-navy">
                    {i + 1}. {d.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="space-y-20">
            {t.docs.map((d, i) => (
              <article key={d.id} id={d.id} aria-labelledby={`${d.id}-t`} className="scroll-mt-40">
                <p className="text-[13px] text-sky-ink tabular">0{i + 1}</p>
                <h2 id={`${d.id}-t`} className="mt-2 text-[clamp(1.6rem,1rem+1.6vw,2.4rem)] leading-tight font-semibold tracking-[-0.03em] text-navy">
                  {d.title}
                </h2>
                <div className="mt-6 rounded-[24px] bg-sky-100/60 p-6">
                  <h3 className="text-[13px] font-medium tracking-[0.08em] text-sky-ink uppercase">{t.summary}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-abyss">{d.summary}</p>
                </div>
                <h3 className="mt-8 text-[17px] font-semibold text-navy">{t.keyPoints}</h3>
                <ul className="mt-3 space-y-3">
                  {d.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[16px] leading-relaxed text-slate">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sky" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                {'audit' in d && d.audit && (
                  <p className="mt-6 rounded-2xl bg-amber/15 p-4 text-[14.5px] leading-relaxed text-[#6b4700]">
                    <strong className="font-semibold">{t.auditLabel}:</strong> {d.audit}
                  </p>
                )}
                <a
                  href={DOC_URL[d.id]}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="press mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-6 text-[15px] font-medium text-white hover:bg-navy-600"
                >
                  {t.readFull} (PDF) ↗
                </a>
                <ConceptNote href={DOC_URL[d.id]} />
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
