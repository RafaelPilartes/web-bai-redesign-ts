import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { type KeyboardEvent, type PointerEvent, useRef, useState } from 'react'
import { CARDS } from '../../constants/cards'
import { useLocale } from '../../hooks/useLocale'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { CardThumb } from './CardThumb'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const MIN = 8
const MAX = 92

/** Debit on one side, credit on the other: drag the divider (or use the keys) to weigh them up. */
export function DebitCreditSlider() {
  const { copy, locale } = useLocale()
  const d = copy.home.divider
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const [split, setSplit] = useState(50)
  const dragging = useRef(false)
  const sweep = useRef<gsap.core.Timeline | null>(null)
  const debit = CARDS.find((c) => c.id === 'multicaixa') ?? CARDS[0]
  const credit = CARDS.find((c) => c.id === 'classic') ?? CARDS[4]

  const apply = (v: number) => {
    const next = Math.round(gsap.utils.clamp(MIN, MAX, v))
    root.current?.style.setProperty('--split', `${next}%`)
    setSplit(next)
  }

  const fromPointer = (e: PointerEvent) => {
    const r = root.current?.getBoundingClientRect()
    if (r) apply(((e.clientX - r.left) / r.width) * 100)
  }

  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2
    const map: Record<string, number> = { ArrowLeft: split - step, ArrowDown: split - step, ArrowRight: split + step, ArrowUp: split + step, Home: MIN, End: MAX }
    if (e.key in map) {
      e.preventDefault()
      apply(map[e.key])
    }
  }

  // One gentle sweep the first time it comes into view, so people see it moves.
  useGSAP(
    () => {
      if (reduced) return
      const state = { v: 50 }
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top 70%',
        once: true,
        onEnter: () => {
          if (dragging.current) return
          sweep.current = gsap
            .timeline({ onUpdate: () => apply(state.v) })
            .to(state, { v: 34, duration: 0.7, ease: 'power2.inOut' })
            .to(state, { v: 64, duration: 0.9, ease: 'power2.inOut' })
            .to(state, { v: 50, duration: 0.6, ease: 'power2.out' })
        },
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  const side = (which: 'left' | 'right') => {
    const isLeft = which === 'left'
    const points = isLeft ? d.leftPoints : d.rightPoints
    const card = isLeft ? debit : credit
    return (
      <div className={`absolute inset-0 flex ${isLeft ? 'justify-start bg-white text-navy' : 'justify-end bg-navy text-white'}`}>
        <span
          className={`pointer-events-none absolute top-[2%] text-[clamp(4.5rem,2rem+11vw,13rem)] leading-none font-semibold tracking-[-0.06em] select-none ${
            isLeft ? 'left-[-0.04em] text-navy/[0.06]' : 'right-[-0.04em] text-white/[0.07]'
          }`}
          aria-hidden="true"
        >
          {isLeft ? d.left : d.right}
        </span>
        <div className={`relative flex w-[min(100%,560px)] flex-col gap-5 p-6 sm:justify-center sm:gap-6 sm:p-12 ${isLeft ? 'justify-start' : 'items-end justify-end text-right'}`}>
          <CardThumb card={card} holder={copy.common.cardHolder} className={`w-[150px] sm:w-[210px] ${isLeft ? '-rotate-6' : 'rotate-6'} drop-shadow-[0_24px_30px_rgb(0_14_35/0.35)]`} />
          <div>
            <p className={`text-[13px] font-medium tracking-[0.08em] uppercase ${isLeft ? 'text-sky-ink' : 'text-sky'}`}>{card.name[locale]}</p>
            <p className="mt-1 text-[clamp(2rem,1.2rem+2.6vw,3.4rem)] leading-none font-semibold tracking-[-0.035em]">{isLeft ? d.left : d.right}</p>
          </div>
          <ul className={`max-w-[30ch] space-y-2.5 text-[15px] leading-snug sm:text-[16.5px] ${isLeft ? 'text-slate' : 'text-haze'}`}>
            {points.map((p) => (
              <li key={p} className={`flex gap-2.5 ${isLeft ? '' : 'flex-row-reverse'}`}>
                <span className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-sky" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div
        ref={root}
        className="relative h-[560px] touch-pan-y overflow-hidden rounded-[32px] select-none sm:h-[520px]"
        style={{ '--split': '50%' } as React.CSSProperties}
        onPointerDown={(e) => {
          dragging.current = true
          sweep.current?.kill()
          ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
          fromPointer(e)
        }}
        onPointerMove={(e) => dragging.current && fromPointer(e)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        {side('right')}
        <div className="absolute inset-0" style={{ clipPath: 'inset(0 calc(100% - var(--split)) 0 0)' }}>
          {side('left')}
        </div>
        <div className="absolute inset-y-0 z-10 w-0" style={{ left: 'var(--split)' }}>
          <div className="absolute inset-y-0 -left-px w-[2px] bg-sky" />
          <div
            role="slider"
            tabIndex={0}
            aria-label={d.slider}
            aria-valuemin={MIN}
            aria-valuemax={MAX}
            aria-valuenow={split}
            aria-valuetext={`${d.left} ${split}% · ${d.right} ${100 - split}%`}
            onKeyDown={onKey}
            className="press absolute top-1/2 left-0 grid size-14 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-sky text-abyss shadow-[0_10px_30px_-6px_rgb(0_161_224/0.7)] outline-offset-4 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-white"
          >
            <svg width="26" height="14" viewBox="0 0 26 14" aria-hidden="true">
              <path d="M7 2 2 7l5 5M19 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-[13.5px] text-slate">{d.hint}</p>
    </div>
  )
}
