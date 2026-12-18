import { useEffect, useRef, useState } from 'react'
import { DebitCreditSlider } from '../components/cards/DebitCreditSlider'
import { AppScreens } from '../components/directo/AppScreens'
import { PhoneFrame } from '../components/directo/PhoneFrame'
import { CardShowcase } from '../components/home/CardShowcase'
import { HeroPeople } from '../components/home/HeroPeople'
import { ScamCheck } from '../components/illustrations/ScamCheck'
import { AtmNetwork, BusinessScene, Padlock, TransferFlight } from '../components/illustrations/Scenes'
import { Eyebrow } from '../components/ui/Badge'
import { Arrow, ButtonLink } from '../components/ui/Button'
import { Flag } from '../components/ui/Flag'
import { RevealGroup, RevealText } from '../components/ui/Reveal'
import { ScrollBand } from '../components/ui/ScrollBand'
import { Section } from '../components/ui/Section'
import { PAYMENT_STEPS } from '../constants/flows'
import { ROUTES } from '../constants/routes'
import { CONSULTED_ON, OFFICIAL, SUPPORT_LINE, SUPPORT_LINE_HREF } from '../constants/site'
import { useLocale } from '../hooks/useLocale'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { getRatesSnapshot } from '../services/exchange.service'
import { formatDate, formatNumber } from '../services/format'

const H2 = 'text-title font-semibold tracking-[-0.035em]'

function Photo({ name, sizes, ratio, className = '', big, small }: { name: string; sizes: string; ratio: string; className?: string; big: number; small: number }) {
  return (
    <img
      src={`/photos/${name}-${big}.webp`}
      srcSet={`/photos/${name}-${small}.webp ${small}w, /photos/${name}-${big}.webp ${big}w`}
      sizes={sizes}
      alt=""
      loading="lazy"
      decoding="async"
      className={`w-full object-cover ${ratio} ${className}`}
    />
  )
}

function DirectoTeaser() {
  const { copy, path } = useLocale()
  const d = copy.home.directo
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced) return
    let timer = 0
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer)
      if (e.isIntersecting) timer = window.setInterval(() => setStep((s) => (s + 1) % PAYMENT_STEPS), 2400)
    })
    if (ref.current) io.observe(ref.current)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [reduced])

  return (
    <Section tone="navy" source={OFFICIAL.directo}>
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <Eyebrow tone="dark">{d.eyebrow}</Eyebrow>
          <RevealText className={`max-w-[14ch] ${H2}`}>{d.title}</RevealText>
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
        <div ref={ref} className="relative">
          <div className="overflow-hidden rounded-[32px] ring-1 ring-white/10">
            <Photo name="directo-man-phone" big={1400} small={800} sizes="(min-width: 1024px) 640px, 100vw" ratio="aspect-[4/5] sm:aspect-[16/12]" />
          </div>
          <div className="absolute right-4 -bottom-10 w-[46%] max-w-[250px] rotate-[5deg] drop-shadow-[0_40px_50px_rgb(0_14_35/0.6)] sm:right-8">
            <PhoneFrame caption={undefined}>
              <AppScreens active={step} />
            </PhoneFrame>
          </div>
          <p className="mt-14 text-[12.5px] text-haze/80">{copy.directo.screens.caption}</p>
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
      <HeroPeople />

      <ScrollBand
        tone="light"
        items={h.band.map((b) => (
          <span key={b} className="text-[clamp(1.6rem,1rem+2.4vw,3.2rem)] font-semibold tracking-[-0.035em]">
            {b}
          </span>
        ))}
      />

      <CardShowcase />

      <Section tone="paper" source={OFFICIAL.cards}>
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>{h.divider.eyebrow}</Eyebrow>
            <RevealText className={`max-w-[18ch] text-navy ${H2}`}>{h.divider.title}</RevealText>
          </div>
        </div>
        <DebitCreditSlider />
      </Section>

      <Section tone="light" source={OFFICIAL.kwikNews}>
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Eyebrow>{h.speed.eyebrow}</Eyebrow>
            <RevealText className={`max-w-[15ch] text-navy ${H2}`}>{h.speed.title}</RevealText>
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
          <div className="rounded-[32px] bg-[linear-gradient(180deg,#F4F8FD,#E9F1FA)] p-2 ring-1 ring-mist sm:p-6">
            <TransferFlight className="w-full" />
          </div>
        </div>
      </Section>

      <DirectoTeaser />

      <Section tone="paper" source={OFFICIAL.branches}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="order-2 rounded-[32px] bg-white p-2 ring-1 ring-mist sm:p-6 lg:order-1">
            <AtmNetwork className="w-full" />
          </div>
          <div className="order-1 lg:order-2">
            <Eyebrow>{h.atm.eyebrow}</Eyebrow>
            <RevealText className={`max-w-[16ch] text-navy ${H2}`}>{h.atm.title}</RevealText>
            <RevealGroup>
              <p className="mt-6 max-w-[44ch] text-[18px] leading-relaxed text-slate">{h.atm.lead}</p>
              <ul className="mt-7 space-y-3">
                {h.atm.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-[16px] text-abyss">
                    <span className="grid size-6 place-items-center rounded-full bg-sky-100 text-sky-ink">
                      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="m2.5 6.2 2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <ButtonLink to={path(ROUTES.support)} variant="ghostDark" className="mt-8">
                {h.atm.cta} <Arrow />
              </ButtonLink>
            </RevealGroup>
          </div>
        </div>
      </Section>

      <Section tone="light" source={OFFICIAL.security}>
        <div className="mb-14 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>{h.security.eyebrow}</Eyebrow>
            <RevealText className={`max-w-[15ch] text-navy ${H2}`}>{h.security.title}</RevealText>
            <RevealGroup>
              <p className="mt-6 max-w-[48ch] text-[18px] leading-relaxed text-slate">{h.security.lead}</p>
            </RevealGroup>
          </div>
          <Padlock className="mx-auto w-full max-w-[440px]" />
        </div>
        <ScamCheck />
        <ButtonLink to={path(ROUTES.security)} variant="ghostDark" className="mt-12">
          {h.security.cta} <Arrow />
        </ButtonLink>
      </Section>

      <ScrollBand
        tone="dark"
        direction={1}
        label={h.exchange.title}
        items={rates.map((r) => (
          <span key={r.code} className="flex items-center gap-3 text-[18px] sm:text-[22px]">
            <Flag code={r.code} size={30} />
            <span className="font-semibold tracking-[0.02em]">{r.code}</span>
            <span className="text-haze tabular">{formatNumber(r.sell, locale)}</span>
          </span>
        ))}
      />

      <Section tone="paper" source={OFFICIAL.exchange}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>{h.exchange.eyebrow}</Eyebrow>
            <RevealText className={`text-navy ${H2}`}>{h.exchange.title}</RevealText>
          </div>
          <p className="text-[14px] text-slate tabular">
            {h.exchange.at} {time} · {formatDate(CONSULTED_ON, locale)}
          </p>
        </div>
        <RevealGroup className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {rates.slice(0, 4).map((r) => (
            <div key={r.code} className="lift rounded-[24px] bg-white p-6 ring-1 ring-mist">
              <div className="flex items-center gap-3">
                <Flag code={r.code} size={34} />
                <div>
                  <p className="text-[15px] font-semibold tracking-[0.02em] text-navy">{r.code}</p>
                  <p className="text-[13px] text-slate">{r.name[locale]}</p>
                </div>
              </div>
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

      <Section tone="light" source={OFFICIAL.business}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <Eyebrow>{h.business.eyebrow}</Eyebrow>
            <RevealText className={`max-w-[15ch] text-navy ${H2}`}>{h.business.title}</RevealText>
            <RevealGroup>
              <p className="mt-6 max-w-[46ch] text-[18px] leading-relaxed text-slate">{h.business.lead}</p>
              <ul className="mt-8 divide-y divide-mist border-y border-mist">
                {h.business.items.map((it) => (
                  <li key={it.t} className="py-4">
                    <p className="text-[17px] font-semibold text-navy">{it.t}</p>
                    <p className="mt-1 text-[15px] leading-snug text-slate">{it.d}</p>
                  </li>
                ))}
              </ul>
              <ButtonLink to={path(ROUTES.business)} variant="ghostDark" className="mt-8">
                {h.business.cta} <Arrow />
              </ButtonLink>
            </RevealGroup>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[32px]">
              <Photo name="luanda-street" big={1200} small={700} sizes="(min-width: 1024px) 600px, 100vw" ratio="aspect-[4/3]" />
            </div>
            <div className="relative -mt-20 ml-auto w-[88%] rounded-[28px] bg-white/95 p-2 shadow-[0_30px_70px_-30px_rgb(0_45_116/0.45)] ring-1 ring-mist backdrop-blur sm:p-4">
              <BusinessScene className="w-full" />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="navy" source={OFFICIAL.support}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <Eyebrow tone="dark">{h.support.eyebrow}</Eyebrow>
            <RevealText className={H2}>{h.support.title}</RevealText>
            <a href={SUPPORT_LINE_HREF} className="press mt-8 inline-block text-[clamp(2.4rem,1rem+5vw,5rem)] font-medium tracking-[-0.03em] text-sky tabular">
              {SUPPORT_LINE}
            </a>
            <RevealGroup>
              <p className="mt-4 max-w-[40ch] text-[18px] leading-relaxed text-haze">{h.support.lead}</p>
              <ButtonLink to={path(ROUTES.support)} variant="ghost" className="mt-8">
                {h.support.cta} <Arrow />
              </ButtonLink>
            </RevealGroup>
          </div>
          <div className="mx-auto w-full max-w-[380px] overflow-hidden rounded-[32px] ring-1 ring-white/10">
            <Photo name="support-woman" big={900} small={500} sizes="380px" ratio="aspect-square" />
          </div>
        </div>
      </Section>
    </>
  )
}
