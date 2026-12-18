import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { useReducedMotion } from '../../hooks/useMediaQuery'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/**
 * A fake scam SMS that gets dissected: each warning sign is highlighted and named,
 * then the verdict lands. Plays once when it scrolls into view.
 */
export function ScamCheck({ className = '' }: { className?: string }) {
  const { copy } = useLocale()
  const s = copy.security.sms
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (reduced) return
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 75%', once: true }, defaults: { ease: 'expo.out' } })
      tl.from('.sc-bubble', { y: 30, opacity: 0, scale: 0.96, duration: 0.8, transformOrigin: '0% 100%' })
      for (let i = 0; i < 4; i++) {
        tl.fromTo(`.sc-mark-${i}`, { backgroundSize: '0% 100%' }, { backgroundSize: '100% 100%', duration: 0.45, ease: 'power2.out' }, i === 0 ? '+=0.2' : '+=0.25')
        tl.from(`.sc-flag-${i}`, { x: -12, opacity: 0, duration: 0.5 }, '<0.1')
      }
      tl.from('.sc-verdict', { scale: 0.9, opacity: 0, rotate: -4, duration: 0.6, ease: 'back.out(2.4)' }, '+=0.25')
    },
    { scope: root, dependencies: [reduced] },
  )

  const mark = (i: number) =>
    `sc-mark-${i} rounded-[4px] bg-no-repeat px-0.5 [background-image:linear-gradient(rgb(255_181_71/0.55),rgb(255_181_71/0.55))]`

  return (
    <div ref={root} className={`grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-center ${className}`}>
      <div className="sc-bubble rounded-[28px] bg-white p-5 text-abyss shadow-[0_30px_80px_-30px_rgb(0_14_35/0.35)] ring-1 ring-mist sm:p-6">
        <div className="flex items-center gap-3 border-b border-mist pb-4">
          <span className="grid size-10 place-items-center rounded-full bg-[#E9EDF3] text-slate" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="19" height="19">
              <path d="M4.5 5.5h15v10h-9l-4.5 3.5v-3.5h-1.5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <p className="text-[15px] font-semibold">
              <span className={mark(0)} style={{ backgroundSize: reduced ? '100% 100%' : '0% 100%' }}>
                {s.from}
              </span>
            </p>
            <p className="text-[12px] text-slate">SMS · 09:41</p>
          </div>
        </div>
        <p className="mt-4 rounded-2xl rounded-tl-md bg-paper p-4 text-[15.5px] leading-relaxed">
          {s.text.map((seg, i) =>
            'f' in seg && seg.f ? (
              <span key={i} className={mark(seg.f)} style={{ backgroundSize: reduced ? '100% 100%' : '0% 100%' }}>
                {seg.t}
              </span>
            ) : (
              <span key={i}>{seg.t}</span>
            ),
          )}
        </p>
      </div>
      <div>
        <ol className="space-y-3">
          {s.flags.map((f, i) => (
            <li key={f} className={`sc-flag-${i} flex items-center gap-3 text-[15px]`}>
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-amber text-[12px] font-semibold text-abyss">{i + 1}</span>
              {f}
            </li>
          ))}
        </ol>
        <p className="sc-verdict mt-6 inline-flex items-center gap-2 rounded-full bg-[#E5484D] px-4 py-2 text-[15px] font-semibold text-white">
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          {s.verdict}
        </p>
      </div>
    </div>
  )
}
