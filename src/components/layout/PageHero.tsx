import type { ReactNode } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { Eyebrow } from '../ui/Badge'
import { ConceptNote } from '../ui/ConceptNote'
import { Container } from '../ui/Container'
import { RevealGroup, RevealText } from '../ui/Reveal'

interface PageHeroProps {
  eyebrow: string
  title: string
  lead: string
  source: string
  actions?: ReactNode
  visual?: ReactNode
  skeleton?: boolean
}

/** Dark page opening in the brand night blue. Title reveals after the intro; visual sits on the right. */
export function PageHero({ eyebrow, title, lead, source, actions, visual, skeleton = false }: PageHeroProps) {
  const { copy } = useLocale()
  return (
    <section className="grain relative overflow-hidden bg-abyss text-white" style={{ paddingTop: 'calc(var(--strip-h) + var(--header-h))' }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/3 right-[-10%] size-[70vmax] rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(closest-side, rgb(0 161 224 / 0.28), transparent)' }}
      />
      <Container className="relative z-10 grid items-center lg:min-h-[56svh] gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          {skeleton && (
            <p className="mb-5 inline-flex rounded-full bg-white/10 px-3 py-1 text-[12px] text-haze ring-1 ring-white/15 ring-inset">{copy.common.skeleton}</p>
          )}
          <RevealText as="h1" hero className="max-w-[16ch] text-title font-semibold tracking-[-0.035em]">
            {title}
          </RevealText>
          <RevealGroup hero>
            <p className="mt-6 max-w-[52ch] text-[18px] leading-relaxed text-haze">{lead}</p>
            {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
          </RevealGroup>
        </div>
        {visual && <div className="relative">{visual}</div>}
      </Container>
      <Container className="relative z-10 pb-8">
        <ConceptNote href={source} tone="dark" />
      </Container>
    </section>
  )
}
