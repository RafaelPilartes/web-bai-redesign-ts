import type { ReactNode } from 'react'
import { ConceptNote } from './ConceptNote'
import { Container } from './Container'

type Tone = 'light' | 'paper' | 'dark' | 'navy'

const TONES: Record<Tone, string> = {
  light: 'bg-white text-abyss',
  paper: 'bg-paper text-abyss',
  dark: 'bg-abyss text-white',
  navy: 'bg-[linear-gradient(180deg,#001A48,#000E23)] text-white',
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
  const dark = tone === 'dark' || tone === 'navy'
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
        <Container className="relative z-10 pt-16 pb-9 sm:pt-20 sm:pb-11">
          {children}
          <ConceptNote href={source} tone={dark ? 'dark' : 'light'} />
        </Container>
      )}
    </section>
  )
}
