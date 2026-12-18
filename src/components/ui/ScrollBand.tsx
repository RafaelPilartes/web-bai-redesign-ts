import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { type ReactNode, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useMediaQuery'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const TONES = {
  light: 'bg-white text-navy border-mist',
  paper: 'bg-paper text-navy border-mist',
  dark: 'bg-abyss text-white border-white/10',
  sky: 'bg-sky text-abyss border-transparent',
}

/**
 * A row that slides sideways while it crosses the viewport, tied to the scroll.
 * Items are repeated so the row never shows an edge.
 */
export function ScrollBand({
  items,
  direction = -1,
  tone = 'light',
  label,
  className = '',
}: {
  items: ReactNode[]
  direction?: 1 | -1
  tone?: keyof typeof TONES
  label?: string
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useGSAP(
    () => {
      if (reduced) return
      const from = direction < 0 ? 0 : -33.333
      gsap.fromTo(
        '.band-row',
        { xPercent: from },
        { xPercent: from + direction * 18, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.4 } },
      )
    },
    { scope: ref, dependencies: [reduced, direction] },
  )
  const row = [...items, ...items, ...items]
  return (
    <div ref={ref} className={`overflow-hidden border-y py-5 sm:py-7 ${TONES[tone]} ${className}`} aria-label={label} role={label ? 'region' : undefined}>
      <div className="band-row flex w-max items-center gap-8 whitespace-nowrap sm:gap-12" aria-hidden={label ? undefined : true}>
        {row.map((item, i) => (
          <div key={i} className="flex items-center gap-8 sm:gap-12" aria-hidden={i >= items.length ? true : undefined}>
            {item}
            <span className="size-1.5 rounded-full bg-current opacity-35" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  )
}
