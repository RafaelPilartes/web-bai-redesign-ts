import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { useIntroViewModel } from '../../viewmodels/useIntroViewModel'

gsap.registerPlugin(useGSAP)

/** First-visit opening: the BAI name draws itself while real loading progress fills below. */
export function Intro() {
  const { copy } = useLocale()
  const { phase, progress, skip, complete, reduced } = useIntroViewModel()
  const root = useRef<HTMLDivElement>(null)
  const counter = useRef({ v: 0 })

  useEffect(() => {
    if (phase === 'gone') return
    const html = document.documentElement
    html.style.overflow = 'hidden'
    return () => {
      html.style.overflow = ''
    }
  }, [phase])

  // Entrance: strokes draw, then the fill and the dot land.
  useGSAP(
    () => {
      if (phase === 'gone' || reduced) return
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.fromTo('.intro-stroke', { strokeDashoffset: 420 }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut', stagger: 0.12 })
        .fromTo('.intro-fill', { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power1.out' }, '-=0.45')
        .fromTo('.intro-dot', { scale: 0.4, opacity: 0, y: -40 }, { scale: 1, opacity: 1, y: 0, duration: 0.7, ease: 'back.out(2.2)' }, '-=0.35')
        .fromTo('.intro-meta', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6 }, 0.2)
    },
    { scope: root, dependencies: [] },
  )

  // Progress bar and number follow the real progress.
  useGSAP(
    () => {
      if (phase === 'gone') return
      gsap.to('.intro-bar', { scaleX: progress, duration: 0.6, ease: 'power2.out' })
      gsap.to(counter.current, {
        v: progress * 100,
        duration: 0.6,
        ease: 'power2.out',
        onUpdate: () => {
          const el = root.current?.querySelector('.intro-pct')
          if (el) el.textContent = `${Math.round(counter.current.v)}%`
        },
      })
    },
    { scope: root, dependencies: [progress] },
  )

  // Exit: the panel lifts away like a curtain.
  useGSAP(
    () => {
      if (phase !== 'leaving') return
      if (reduced) {
        gsap.to(root.current, { opacity: 0, duration: 0.25, onComplete: complete })
        return
      }
      gsap
        .timeline({ onComplete: complete })
        .to('.intro-mark', { y: -24, opacity: 0, duration: 0.5, ease: 'power2.in' })
        .to('.intro-meta', { opacity: 0, duration: 0.3 }, 0)
        .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.85, ease: 'expo.inOut' }, 0.15)
    },
    { scope: root, dependencies: [phase] },
  )

  if (phase === 'gone') return null

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[60] grid place-items-center bg-abyss text-white"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <p className="sr-only">{copy.intro.label}</p>
      <div className="intro-mark flex flex-col items-center">
        <svg viewBox="0 0 300 120" className="w-[min(62vw,340px)]" aria-hidden="true">
          <text
            x="10"
            y="100"
            className="intro-stroke"
            fill="none"
            stroke="white"
            strokeWidth="1.6"
            strokeDasharray="420"
            strokeDashoffset={reduced ? 0 : 420}
            style={{ font: '600 124px "Rubik Variable", Rubik, sans-serif', letterSpacing: '-6px' }}
          >
            BAI
          </text>
          <text x="10" y="100" className="intro-fill" fill="white" opacity={reduced ? 1 : 0} style={{ font: '600 124px "Rubik Variable", Rubik, sans-serif', letterSpacing: '-6px' }}>
            BAI
          </text>
          <circle className="intro-dot" cx="246" cy="88" r="13" fill="#00A1E0" style={{ transformOrigin: '246px 88px', transformBox: 'fill-box' }} />
        </svg>
      </div>
      <div className="intro-meta absolute inset-x-0 bottom-0 px-6 pb-[max(28px,env(safe-area-inset-bottom))] sm:px-12">
        <div className="mb-3 flex items-end justify-between text-[13px] text-haze">
          <span>{copy.common.loading}</span>
          <output className="intro-pct tabular text-[13px] text-white">0%</output>
        </div>
        <div className="h-px w-full bg-white/15">
          <div className="intro-bar h-px origin-left scale-x-0 bg-sky" />
        </div>
        <button type="button" onClick={skip} className="press mt-5 cursor-pointer text-[13px] text-haze underline-offset-4 hover:text-white hover:underline">
          {copy.intro.skip}
        </button>
      </div>
    </div>
  )
}
