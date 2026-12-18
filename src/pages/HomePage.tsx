import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, useState } from 'react'
import { CardPicker } from '../components/cards/CardPicker'
import { CardStage } from '../components/cards/CardStage'
import { AppScreens } from '../components/directo/AppScreens'
import { PhoneFrame } from '../components/directo/PhoneFrame'
import { KwikFlow } from '../components/illustrations/KwikFlow'
import { ScamCheck } from '../components/illustrations/ScamCheck'
import { Eyebrow } from '../components/ui/Badge'
import { Arrow, ButtonLink, ConceptAction } from '../components/ui/Button'
import { ConceptNote } from '../components/ui/ConceptNote'
import { Container } from '../components/ui/Container'
import { RevealGroup, RevealText } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { ROUTES } from '../constants/routes'
import { CONSULTED_ON, OFFICIAL, SUPPORT_LINE, SUPPORT_LINE_HREF } from '../constants/site'
import { useLocale } from '../hooks/useLocale'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { formatDate, formatNumber } from '../services/format'
import { getRatesSnapshot } from '../services/exchange.service'
import { useCardsViewModel } from '../viewmodels/useCardsViewModel'

gsap.registerPlugin(useGSAP, ScrollTrigger)

function HeroStage() {
  const { copy, path, locale } = useLocale()
  const h = copy.home
  const vm = useCardsViewModel()
  const reduced = useReducedMotion()
  const wrap = useRef<HTMLElement>(null)
  const flipRef = useRef(0)
  const pinned = !reduced

  useGSAP(
    () => {
      if (!pinned) return
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: wrap.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (self) => {
            // One full turn between 8% and 62% of the stage: front → back → front.
            const p = gsap.utils.clamp(0, 1, (self.progress - 0.08) / 0.54)
            flipRef.current = gsap.parseEase('power2.inOut')(p) * 2
          },
        },
      })
      tl.to('.hero-copy', { y: -90, opacity: 0, duration: 0.25 }, 0.12)
        .to('.hero-hint', { opacity: 0, duration: 0.08 }, 0.02)
        .fromTo('.cards-copy', { y: 60, opacity: 0, pointerEvents: 'none' }, { y: 0, opacity: 1, pointerEvents: 'auto', duration: 0.22 }, 0.42)
        .to({}, { duration: 0.28 })
    },
    { scope: wrap, dependencies: [pinned] },
  )

  const heroCopy = (
    <div className={`hero-copy ${pinned ? 'lg:flex lg:h-full lg:flex-col lg:justify-center' : ''}`}>
      <Eyebrow tone="dark">{h.eyebrow}</Eyebrow>
      <RevealText as="h1" hero className="max-w-[13ch] text-display font-semibold tracking-[-0.045em]">
        {h.title}
      </RevealText>
      <RevealGroup hero>
        <p className="mt-6 max-w-[44ch] text-[17px] leading-relaxed text-haze sm:text-[19px]">{h.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ConceptAction action={h.ctaPrimary} href={OFFICIAL.onlineAccount}>
            {h.ctaPrimary} <Arrow />
          </ConceptAction>
          <ButtonLink to={`${path(ROUTES.personal)}#cartoes`} variant="ghost">
            {h.ctaSecondary}
          </ButtonLink>
        </div>
      </RevealGroup>
    </div>
  )

  const cardsCopy = (
    <div className={pinned ? 'cards-copy absolute inset-x-0 bottom-16 flex flex-col justify-end opacity-0 lg:inset-y-0 lg:justify-center' : 'cards-copy mt-24'}>
      <div className="hidden sm:block">
        <Eyebrow tone="dark">{h.cards.eyebrow}</Eyebrow>
      </div>
      <h2 className="max-w-[18ch] text-[clamp(1.9rem,1rem+2.3vw,3.3rem)] leading-[1.02] font-semibold tracking-[-0.035em]">{h.cards.title}</h2>
      <p className="mt-4 hidden max-w-[46ch] text-[16.5px] leading-relaxed text-haze xl:block">{h.cards.lead}</p>
      <div className="mt-6">
        <CardPicker cards={vm.cards} selectedId={vm.selected.id} onSelect={vm.select} scroll />
      </div>
      <p className="mt-4 max-w-[52ch] text-[14.5px] leading-snug text-white/85" aria-live="polite">
        <span className="font-medium text-white">{vm.selected.name[locale]}</span> · {vm.selected.pitch[locale]}
      </p>
      <ButtonLink to={`${path(ROUTES.personal)}#cartoes`} variant="light" className="mt-5 self-start">
        {h.cards.cta} <Arrow />
      </ButtonLink>
    </div>
  )

  return (
    <section ref={wrap} aria-label={h.title} className="tinted grain relative text-white" style={{ height: pinned ? '280svh' : 'auto' }}>
      <div className={`${pinned ? 'sticky top-0 h-[100svh]' : ''} overflow-hidden`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-20%] right-[-20%] size-[90vmax] rounded-full"
          style={{ background: `radial-gradient(closest-side, ${vm.selected.look.accent}40, transparent 70%)`, transition: 'background 700ms ease' }}
        />
        <Container className="relative z-10 flex h-full flex-col pt-[calc(var(--strip-h)+var(--header-h))] lg:grid lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className={`relative order-2 pb-10 lg:order-1 lg:pb-0 ${pinned ? 'lg:h-full' : 'lg:py-24'}`}>
            {heroCopy}
            {cardsCopy}
          </div>
          <div className="relative order-1 h-[37svh] shrink-0 sm:h-[42svh] lg:order-2 lg:h-[78svh]">
            <CardStage card={vm.selected} flipRef={flipRef} fill={0.86} className="absolute inset-0" />
          </div>
        </Container>
        {pinned && (
          <p className="hero-hint absolute right-8 bottom-6 z-10 hidden items-center gap-2 text-[12.5px] text-haze lg:right-12 lg:flex">
            <span className="hint-dot block h-6 w-[2px] overflow-hidden rounded-full bg-white/20" aria-hidden="true" />
            {h.scrollHint}
          </p>
        )}
        <Container className={pinned ? 'absolute inset-x-0 bottom-0 z-10' : 'relative z-10'}>
          <ConceptNote href={OFFICIAL.cards} tone="dark" />
          <div className="h-5" />
        </Container>
      </div>
    </section>
  )
}

function DirectoTeaser() {
  const { copy, path } = useLocale()
  const d = copy.home.directo
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  // Quietly cycles the app screens while the phone is on screen.
  useEffect(() => {
    if (reduced) return
    let timer = 0
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer)
      if (e.isIntersecting) timer = window.setInterval(() => setStep((s) => (s + 1) % 6), 2200)
    })
    if (ref.current) io.observe(ref.current)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [reduced])

  return (
    <Section tone="tinted" source={OFFICIAL.directo}>
      <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
        <div ref={ref} className="flex justify-center lg:order-2">
          <PhoneFrame className="w-full max-w-[300px] text-haze" caption={copy.directo.screens.caption}>
            <AppScreens active={step} />
          </PhoneFrame>
        </div>
        <div className="lg:order-1">
          <Eyebrow tone="dark">{d.eyebrow}</Eyebrow>
          <RevealText className="max-w-[14ch] text-title font-semibold tracking-[-0.035em]">{d.title}</RevealText>
          <RevealGroup>
            <p className="mt-6 max-w-[46ch] text-[18px] leading-relaxed text-haze">{d.lead}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {copy.directo.features.items.slice(0, 4).map((f) => (
                <li key={f} className="flex gap-3 rounded-2xl bg-white/[0.06] p-4 text-[15px] leading-snug ring-1 ring-white/10 ring-inset">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-sky" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <ButtonLink to={path(ROUTES.directo)} variant="light" className="mt-9">
              {d.cta} <Arrow />
            </ButtonLink>
          </RevealGroup>
        </div>
      </div>
    </Section>
  )
}

export function HomePage() {
  const { copy, path, locale } = useLocale()
  const h = copy.home
  const { rates, time } = getRatesSnapshot()

  return (
    <>
      <HeroStage />

      <Section tone="paper" source={OFFICIAL.kwikNews}>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>{h.speed.eyebrow}</Eyebrow>
            <RevealText className="max-w-[15ch] text-title font-semibold tracking-[-0.035em] text-navy">{h.speed.title}</RevealText>
            <RevealGroup>
              <p className="mt-6 max-w-[44ch] text-[18px] leading-relaxed text-slate">{h.speed.lead}</p>
              <p className="mt-6 inline-flex rounded-full bg-sky-100 px-3.5 py-1.5 text-[13px] font-medium text-sky-ink">{h.speed.badge}</p>
              <div>
                <ButtonLink to={path(ROUTES.transfers)} variant="ghostDark" className="mt-8">
                  {h.speed.cta} <Arrow />
                </ButtonLink>
              </div>
            </RevealGroup>
          </div>
          <div className="rounded-[32px] bg-white p-4 shadow-[0_30px_80px_-40px_rgb(0_45_116/0.35)] ring-1 ring-mist sm:p-8">
            <KwikFlow tone="light" className="w-full" />
          </div>
        </div>
      </Section>

      <DirectoTeaser />

      <Section tone="light" source={OFFICIAL.security}>
        <div className="mb-14 max-w-[720px]">
          <Eyebrow>{h.security.eyebrow}</Eyebrow>
          <RevealText className="text-title font-semibold tracking-[-0.035em] text-navy">{h.security.title}</RevealText>
          <RevealGroup>
            <p className="mt-6 max-w-[52ch] text-[18px] leading-relaxed text-slate">{h.security.lead}</p>
          </RevealGroup>
        </div>
        <ScamCheck />
        <ButtonLink to={path(ROUTES.security)} variant="ghostDark" className="mt-12">
          {h.security.cta} <Arrow />
        </ButtonLink>
      </Section>

      <Section tone="paper" source={OFFICIAL.exchange}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>{h.exchange.eyebrow}</Eyebrow>
            <RevealText className="text-title font-semibold tracking-[-0.035em] text-navy">{h.exchange.title}</RevealText>
          </div>
          <p className="text-[14px] text-slate tabular">
            {h.exchange.at} {time} · {formatDate(CONSULTED_ON, locale)}
          </p>
        </div>
        <RevealGroup className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {rates.slice(0, 4).map((r) => (
            <div key={r.code} className="rounded-[24px] bg-white p-6 ring-1 ring-mist">
              <p className="text-[15px] font-semibold tracking-[0.02em] text-navy">{r.code}</p>
              <p className="text-[13px] text-slate">{r.name[locale]}</p>
              <dl className="mt-5 grid grid-cols-2 gap-3 tabular">
                <div>
                  <dt className="text-[12px] text-slate">{h.exchange.buy}</dt>
                  <dd className="mt-1 text-[20px] font-medium tracking-[-0.02em]">{formatNumber(r.buy, locale)}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-slate">{h.exchange.sell}</dt>
                  <dd className="mt-1 text-[20px] font-medium tracking-[-0.02em]">{formatNumber(r.sell, locale)}</dd>
                </div>
              </dl>
            </div>
          ))}
        </RevealGroup>
        <ButtonLink to={path(ROUTES.exchange)} variant="ghostDark" className="mt-10">
          {h.exchange.cta} <Arrow />
        </ButtonLink>
      </Section>

      <Section tone="tinted" source={OFFICIAL.support}>
        <div className="grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Eyebrow tone="dark">{h.support.eyebrow}</Eyebrow>
            <RevealText className="text-title font-semibold tracking-[-0.035em]">{h.support.title}</RevealText>
            <a href={SUPPORT_LINE_HREF} className="press mt-8 inline-block text-[clamp(2rem,1rem+4vw,4.4rem)] font-medium tracking-[-0.03em] text-sky tabular">
              {SUPPORT_LINE}
            </a>
          </div>
          <RevealGroup>
            <p className="max-w-[40ch] text-[18px] leading-relaxed text-haze">{h.support.lead}</p>
            <ButtonLink to={path(ROUTES.support)} variant="ghost" className="mt-8">
              {h.support.cta} <Arrow />
            </ButtonLink>
          </RevealGroup>
        </div>
      </Section>
    </>
  )
}
