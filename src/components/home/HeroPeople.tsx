import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { CARDS } from '../../constants/cards'
import { PAYMENT_STEPS } from '../../constants/flows'
import { ROUTES } from '../../constants/routes'
import { OFFICIAL } from '../../constants/site'
import { useLocale } from '../../hooks/useLocale'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { onIntroDone } from '../../services/introGate'
import { CardStage } from '../cards/CardStage'
import { AppScreens } from '../directo/AppScreens'
import { PhoneFrame } from '../directo/PhoneFrame'
import { Arrow, ButtonLink, ConceptAction } from '../ui/Button'
import { ConceptNote } from '../ui/ConceptNote'
import { Container } from '../ui/Container'
import { Icon } from '../ui/Icon'
import { RevealGroup, RevealText } from '../ui/Reveal'

gsap.registerPlugin(useGSAP)

const PORTRAITS = [
  { src: 'hero-woman', pos: 'left-[0%] top-[6%]' },
  { src: 'hero-man-phone', pos: 'right-[0%] top-[0%]' },
  { src: 'hero-woman-blue', pos: 'left-[4%] bottom-[0%]' },
  { src: 'hero-man', pos: 'right-[4%] bottom-[6%]' },
]

/**
 * People, the redesigned app and the card in one picture, lit from behind in brand blue.
 * The phone plays the KWiK flow on its own; the card follows the pointer.
 */
export function HeroPeople() {
  const { copy, path } = useLocale()
  const h = copy.home
  const reduced = useReducedMotion()
  const root = useRef<HTMLElement>(null)
  const [step, setStep] = useState(0)
  const card = CARDS.find((c) => c.id === 'multicaixa') ?? CARDS[0]

  // The phone runs through the transfer while the hero is on screen.
  useEffect(() => {
    if (reduced) return
    let timer = 0
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer)
      if (e.isIntersecting) timer = window.setInterval(() => setStep((s) => (s + 1) % PAYMENT_STEPS), 2600)
    })
    if (root.current) io.observe(root.current)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [reduced])

  useGSAP(
    () => {
      const el = root.current
      if (reduced || !el) return
      // Elements, not selector strings: the timeline is built after the intro, outside this
      // context, where scoped selectors no longer resolve.
      const all = (sel: string) => Array.from(el.querySelectorAll<HTMLElement>(sel))
      const [glow, tiles, phone, card, chips] = ['.hp-glow', '.hp-tile', '.hp-phone', '.hp-card', '.hp-chip'].map(all)
      gsap.set([...tiles, ...phone, ...card, ...chips], { autoAlpha: 0 })
      return onIntroDone(() => {
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .fromTo(glow, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6 }, 0)
          .fromTo(tiles, { autoAlpha: 0, y: 40, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.1, stagger: 0.08 }, 0.1)
          .fromTo(phone, { autoAlpha: 0, y: 90, rotate: -14 }, { autoAlpha: 1, y: 0, rotate: -7, duration: 1.3 }, 0.3)
          .fromTo(card, { autoAlpha: 0, x: 80, y: 30 }, { autoAlpha: 1, x: 0, y: 0, duration: 1.2 }, 0.55)
          .fromTo(chips, { autoAlpha: 0, y: 14, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.12, ease: 'back.out(2)' }, 0.95)
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <section ref={root} aria-labelledby="hero-title" className="grain relative overflow-hidden bg-abyss text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hp-glow absolute top-[8%] right-[-10%] size-[min(1100px,120vw)] rounded-full bg-[radial-gradient(closest-side,rgb(0_161_224/0.42),rgb(0_45_116/0.35)_45%,transparent_72%)] lg:right-[-6%]" />
        <div className="absolute bottom-[-30%] left-[-20%] size-[70vmax] rounded-full bg-[radial-gradient(closest-side,rgb(11_63_148/0.45),transparent_70%)]" />
      </div>

      <Container className="relative z-10 grid grid-cols-[minmax(0,1fr)] gap-8 pt-[calc(var(--strip-h)+var(--header-h)+28px)] sm:gap-10 sm:pt-[calc(var(--strip-h)+var(--header-h)+40px)] pb-8 lg:min-h-[100svh] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-6 lg:pb-14">
        <div className="relative z-10">
          <p className="flex items-center gap-2 text-[13px] font-medium tracking-[0.04em] text-haze">
            <span className="size-1.5 rounded-full bg-sky" aria-hidden="true" />
            {h.eyebrow}
          </p>
          <RevealText as="h1" hero id="hero-title" className="mt-5 max-w-[14ch] text-[clamp(2.1rem,1.15rem+2.6vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
            {h.titleLead} <span className="text-sky">{h.titleAccent}</span>
          </RevealText>
          <RevealGroup hero>
            <p className="mt-6 max-w-[42ch] text-[17px] leading-relaxed text-haze sm:text-[18px]">{h.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ConceptAction action={h.ctaPrimary} href={OFFICIAL.onlineAccount}>
                {h.ctaPrimary} <Arrow />
              </ConceptAction>
              <ButtonLink to={`${path(ROUTES.personal)}#cartoes`} variant="ghost">
                {h.ctaSecondary}
              </ButtonLink>
            </div>
            <dl className="mt-12 hidden max-w-[520px] grid-cols-3 gap-4 border-t border-white/12 pt-6 sm:grid">
              {h.stats.map((s) => (
                <div key={s.k}>
                  <dt className="sr-only">{s.v}</dt>
                  <dd className="text-[clamp(1.15rem,0.9rem+1vw,1.7rem)] leading-none font-semibold tracking-[-0.03em] tabular">{s.k}</dd>
                  <dd className="mt-2 text-[12.5px] leading-snug text-haze sm:text-[13.5px]">{s.v}</dd>
                </div>
              ))}
            </dl>
          </RevealGroup>
        </div>

        {/* The picture: four people, the phone, the card */}
        <div className="relative mx-auto aspect-[10/11] w-full max-w-[640px] sm:aspect-[1/1]" aria-hidden="true">
          {PORTRAITS.map((p, i) => (
            <figure key={p.src} className={`hp-tile absolute w-[39%] overflow-hidden rounded-[22px] ring-1 ring-white/10 sm:rounded-[28px] ${p.pos}`}>
              <img
                src={`/photos/${p.src}-720.webp`}
                srcSet={`/photos/${p.src}-400.webp 400w, /photos/${p.src}-720.webp 720w`}
                sizes="(min-width: 1024px) 250px, 40vw"
                alt=""
                width={720}
                height={900}
                loading={i < 2 ? 'eager' : 'lazy'}
                className="aspect-[4/5] w-full object-cover"
              />
              <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(0_14_35/0.55))]" />
            </figure>
          ))}

          <div className="hp-phone absolute top-1/2 left-1/2 w-[46%] -translate-x-[58%] -translate-y-1/2 -rotate-[7deg] drop-shadow-[0_40px_60px_rgb(0_14_35/0.65)]">
            <PhoneFrame>
              <AppScreens active={step} />
            </PhoneFrame>
          </div>

          <div className="hp-card absolute right-[-6%] bottom-[4%] h-[42%] w-[66%] sm:right-[-10%]">
            <CardStage card={card} interactive fill={0.92} className="absolute inset-0" />
          </div>

          <div className="hp-chip absolute top-[16%] right-[2%] flex items-center gap-2.5 rounded-full bg-white py-2 pr-4 pl-2 text-abyss shadow-[0_18px_40px_-14px_rgb(0_14_35/0.7)]">
            <span className="grid size-8 place-items-center rounded-full bg-sky text-abyss">
              <Icon name="bolt" size={16} />
            </span>
            <span className="text-[12.5px] leading-tight">
              <span className="block font-semibold">{h.chips[0]}</span>
              <span className="block text-slate tabular">+ Kz 25 000,00</span>
            </span>
          </div>
          <div className="hp-chip absolute bottom-[2%] left-[0%] flex items-center gap-2 rounded-full bg-navy/90 py-2 pr-4 pl-2 text-[12.5px] font-medium ring-1 ring-white/15 backdrop-blur">
            <span className="grid size-7 place-items-center rounded-full bg-white/15">
              <Icon name="shield" size={14} />
            </span>
            {h.chips[1]}
          </div>
        </div>
      </Container>

      <Container className="relative z-10 pb-6">
        <ConceptNote href={OFFICIAL.onlineAccount} tone="dark" />
      </Container>
    </section>
  )
}
