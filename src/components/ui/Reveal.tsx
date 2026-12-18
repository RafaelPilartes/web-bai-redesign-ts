import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { type ElementType, type ReactNode, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { onIntroDone } from '../../services/introGate'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

interface RevealTextProps {
  as?: ElementType
  children: ReactNode
  className?: string
  /** Hero titles wait for the opening and play on load instead of on scroll. */
  hero?: boolean
  delay?: number
  id?: string
}

/** Title that rises line by line out of a mask. Reduced motion: a short fade. */
export function RevealText({ as: Tag = 'h2', children, className = '', hero = false, delay = 0, id }: RevealTextProps) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      if (reduced) {
        gsap.from(el, { opacity: 0, duration: 0.4, ease: 'power1.out', scrollTrigger: hero ? undefined : { trigger: el, start: 'top 88%', once: true } })
        return
      }
      let split: SplitText | undefined
      gsap.set(el, { opacity: 0 })
      const play = () => {
        split = SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'reveal-line-inner',
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { opacity: 1 })
            return gsap.from(self.lines, {
              yPercent: 115,
              rotate: 2.5,
              transformOrigin: '0% 100%',
              duration: 1.05,
              ease: 'expo.out',
              // Non-uniform stagger: the first line leads, the rest follow closer.
              stagger: { each: 0.09, ease: 'power2.in' },
              delay,
              scrollTrigger: hero ? undefined : { trigger: el, start: 'top 88%', once: true },
            })
          },
        })
      }
      const cancel = hero ? onIntroDone(play) : (play(), () => {})
      return () => {
        cancel()
        split?.revert()
      }
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  )
}

interface RevealGroupProps {
  children: ReactNode
  className?: string
  as?: ElementType
  /** Selector of the items inside, defaults to direct children. */
  items?: string
  hero?: boolean
}

/** One entrance for a group: items rise a little, staggered by order of importance. */
export function RevealGroup({ children, className = '', as: Tag = 'div', items = ':scope > *', hero = false }: RevealGroupProps) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const targets = el.querySelectorAll(items)
      if (!targets.length) return
      // Explicit start and end values (fromTo + overwrite) so a re-run never captures a mid-tween state.
      const from: gsap.TweenVars = reduced ? { opacity: 0 } : { opacity: 0, y: 26 }
      const to: gsap.TweenVars = reduced
        ? { opacity: 1, duration: 0.35, ease: 'power1.out', overwrite: true }
        : { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: { each: 0.07, ease: 'power1.in' }, overwrite: true }
      gsap.set(targets, from)
      if (hero) return onIntroDone(() => gsap.fromTo(targets, from, { ...to, delay: 0.25 }))
      gsap.fromTo(targets, from, { ...to, scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
