import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { type CSSProperties, useRef } from 'react'
import { ROUTES } from '../../constants/routes'
import { OFFICIAL } from '../../constants/site'
import { useLocale } from '../../hooks/useLocale'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { useCardsViewModel } from '../../viewmodels/useCardsViewModel'
import { CardPicker } from '../cards/CardPicker'
import { CardStage } from '../cards/CardStage'
import { Eyebrow } from '../ui/Badge'
import { Arrow, ButtonLink } from '../ui/Button'
import { ConceptNote } from '../ui/ConceptNote'
import { Container } from '../ui/Container'
import { RevealText } from '../ui/Reveal'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/**
 * The cards showcase. It is the only place where a card's colour reaches the background:
 * picking a card turns this section (and nothing else) to that card's ground.
 */
export function CardShowcase() {
  const { copy, path, locale } = useLocale()
  const h = copy.home.cards
  const vm = useCardsViewModel()
  const reduced = useReducedMotion()
  const wrap = useRef<HTMLElement>(null)
  const flipRef = useRef(0)
  const s = vm.selected

  // While the section is pinned, scrolling turns the card over and back.
  useGSAP(
    () => {
      if (reduced) return
      ScrollTrigger.create({
        trigger: wrap.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate: (self) => {
          const p = gsap.utils.clamp(0, 1, (self.progress - 0.1) / 0.75)
          flipRef.current = gsap.parseEase('power2.inOut')(p) * 2
        },
      })
    },
    { scope: wrap, dependencies: [reduced] },
  )

  // Hand-off: the details slide in from the side the new card sits on.
  const prev = useRef(s.id)
  useGSAP(
    () => {
      if (reduced || prev.current === s.id) return
      const dir = vm.cards.findIndex((c) => c.id === s.id) > vm.cards.findIndex((c) => c.id === prev.current) ? 1 : -1
      prev.current = s.id
      gsap.fromTo('.cs-detail', { autoAlpha: 0, x: 40 * dir }, { autoAlpha: 1, x: 0, duration: 0.7, ease: 'expo.out', overwrite: true })
      gsap.fromTo('.cs-stage', { scale: 0.94 }, { scale: 1, duration: 0.9, ease: 'expo.out', overwrite: true })
    },
    { scope: wrap, dependencies: [s.id, reduced] },
  )

  return (
    <section
      ref={wrap}
      id="cartoes"
      aria-labelledby="cards-title"
      className="tinted grain relative text-white"
      style={{ '--tint': s.look.pageTint, height: reduced ? 'auto' : '220svh' } as CSSProperties}
    >
      <div className={reduced ? '' : 'sticky top-0 flex h-[100svh] flex-col overflow-hidden'}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-15%] right-[-15%] size-[80vmax] rounded-full"
          style={{ background: `radial-gradient(closest-side, ${s.look.accent}38, transparent 70%)`, transition: 'background 700ms ease' }}
        />
        <Container className="relative z-10 grid flex-1 grid-cols-[minmax(0,1fr)] content-center gap-6 pt-[calc(var(--header-h)+28px)] pb-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12">
          <div className="order-2 lg:order-1">
            <Eyebrow tone="dark">{h.eyebrow}</Eyebrow>
            <RevealText id="cards-title" className="max-w-[16ch] text-[clamp(1.9rem,1rem+2.4vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.035em]">
              {h.title}
            </RevealText>
            <p className="mt-4 hidden max-w-[44ch] text-[16px] leading-relaxed text-white/75 sm:block">{h.lead}</p>
            <div className="mt-6">
              <CardPicker cards={vm.cards} selectedId={s.id} onSelect={vm.select} scroll />
            </div>
            <div className="cs-detail mt-5 min-h-[84px]" aria-live="polite">
              <p className="text-[19px] font-semibold tracking-[-0.02em]">{s.name[locale]}</p>
              <p className="mt-1 max-w-[50ch] text-[15px] leading-snug text-white/75">{s.pitch[locale]}</p>
            </div>
            <ButtonLink to={`${path(ROUTES.personal)}#cartoes`} variant="light" className="mt-5">
              {h.cta} <Arrow />
            </ButtonLink>
          </div>
          <div className="cs-stage relative order-1 h-[34svh] sm:h-[42svh] lg:order-2 lg:h-[66svh]">
            <CardStage card={s} flipRef={flipRef} fill={0.88} className="absolute inset-0" />
          </div>
        </Container>
        <Container className="relative z-10 pb-4">
          <ConceptNote href={OFFICIAL.cards} tone="dark" />
        </Container>
      </div>
    </section>
  )
}
