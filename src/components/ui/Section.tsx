import type { ReactNode } from 'react'
import { ConceptNote } from './ConceptNote'
import { Container } from './Container'

type Tone = 'light' | 'paper' | 'dark' | 'tinted'

const TONES: Record<Tone, string> = {
  light: 'bg-white text-abyss',
  paper: 'bg-paper text-abyss',
  dark: 'bg-abyss text-white',
  tinted: 'tinted text-white',
}

interface SectionProps {
  id?: string
  tone?: Tone
  /** Official page this section's facts come from. Renders the concept note. */
  source: string
  children: ReactNode
  className?: string
  bare?: boolean
  labelledBy?: string
}

/** Content section. Every one ends with the concept note pointing to its official page. */
export function Section({ id, tone = 'light', source, children, className = '', bare = false, labelledBy }: SectionProps) {
  const dark = tone === 'dark' || tone === 'tinted'
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative ${TONES[tone]} ${dark ? 'grain' : ''} ${className}`}>
      {bare ? (
        <>
          {children}
          <Container className="relative z-10 pb-10">
            <ConceptNote href={source} tone={dark ? 'dark' : 'light'} />
          </Container>
        </>
      ) : (
        <Container className="relative z-10 py-24 sm:py-32">
          {children}
          <ConceptNote href={source} tone={dark ? 'dark' : 'light'} />
        </Container>
      )}
    </section>
  )
}
