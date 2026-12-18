import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { AppScreens } from '../components/directo/AppScreens'
import { PhoneFrame } from '../components/directo/PhoneFrame'
import { PageHero } from '../components/layout/PageHero'
import { Eyebrow } from '../components/ui/Badge'
import { Arrow, ConceptAction } from '../components/ui/Button'
import { RevealGroup, RevealText } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { PAYMENT_STEPS } from '../constants/flows'
import { OFFICIAL } from '../constants/site'
import { useLocale } from '../hooks/useLocale'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { usePaymentFlowViewModel } from '../viewmodels/usePaymentFlowViewModel'

gsap.registerPlugin(useGSAP, ScrollTrigger)

function PaymentFlow() {
  const { copy } = useLocale()
  const d = copy.directo
  const vm = usePaymentFlowViewModel()
  const reduced = useReducedMotion()
  const pinRef = useRef<HTMLDivElement>(null)
  const stRef = useRef<ScrollTrigger | null>(null)

  useGSAP(
    () => {
      if (reduced) return
      // Pin just under the concept strip and the header, whatever their height.
      const offset = () => {
        const css = getComputedStyle(document.documentElement)
        return parseFloat(css.getPropertyValue('--strip-h')) + parseFloat(css.getPropertyValue('--header-h')) + 12
      }
      stRef.current = ScrollTrigger.create({
        trigger: pinRef.current,
        start: () => `top top+=${offset()}`,
        end: () => `+=${window.innerHeight * 0.55 * PAYMENT_STEPS}`,
        pin: true,
        onUpdate: (self) => vm.fromProgress(self.progress),
      })
      gsap.to('.flow-bar', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: pinRef.current, start: () => `top top+=${offset()}`, end: () => `+=${window.innerHeight * 0.55 * PAYMENT_STEPS}`, scrub: true },
      })
    },
    { scope: pinRef, dependencies: [reduced] },
  )

  const goTo = (i: number) => {
    const st = stRef.current
    if (!st) return vm.setStep(i)
    window.scrollTo({ top: st.start + ((i + 0.5) / PAYMENT_STEPS) * (st.end - st.start), behavior: 'smooth' })
  }

  const heading = (
    <>
      <Eyebrow>{d.eyebrow}</Eyebrow>
      <h2 className="text-[clamp(1.9rem,1rem+2.6vw,3.2rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-navy">{d.flowTitle}</h2>
      <p className="mt-3 text-[16px] text-slate">{d.flowLead}</p>
    </>
  )

  return (
    <>
    <div className="mb-10 lg:hidden">{heading}</div>
    <div ref={pinRef} className="grid items-center gap-6 lg:min-h-[calc(100svh-140px)] lg:grid-cols-[1fr_auto_1fr] lg:gap-14">
      <div className="order-2 lg:order-1">
        <div className="hidden lg:block">{heading}</div>
        <ol className="relative mt-8 hidden space-y-1 pl-5 lg:block">
          <span className="absolute top-2 bottom-2 left-0 w-[2px] rounded-full bg-mist" aria-hidden="true">
            <span className="flow-bar block h-full w-full origin-top scale-y-0 rounded-full bg-sky" />
          </span>
          {d.steps.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-current={vm.step === i ? 'step' : undefined}
                className={`w-full cursor-pointer rounded-2xl px-4 py-3 text-left transition-[background-color,opacity] duration-300 ${vm.step === i ? 'bg-paper opacity-100' : 'opacity-45 hover:opacity-80'}`}
              >
                <span className="text-[13px] text-sky-ink tabular">0{i + 1}</span>
                <span className="ml-3 text-[17px] font-medium text-abyss">{s.title}</span>
                <span className={`grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out)] ${vm.step === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <span className="overflow-hidden">
                    <span className="block pt-1.5 pl-9 text-[15px] leading-relaxed text-slate">{s.body}</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        {/* Phone-sized: only the current step, with dots */}
        <div className="lg:hidden" aria-live="polite">
          <p className="text-[13px] text-sky-ink tabular">
            0{vm.step + 1} / 0{PAYMENT_STEPS}
          </p>
          <p className="mt-1 text-[19px] font-medium text-abyss">{d.steps[vm.step].title}</p>
          <p className="mt-1 text-[15px] leading-relaxed text-slate">{d.steps[vm.step].body}</p>
          <div className="mt-4 flex gap-1.5" aria-hidden="true">
            {d.steps.map((s, i) => (
              <span key={s.title} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= vm.step ? 'bg-sky' : 'bg-mist'}`} />
            ))}
          </div>
          {reduced && (
            <div className="mt-5 flex gap-2">
              <button type="button" onClick={vm.prev} className="press cursor-pointer rounded-full px-4 py-2 text-[14px] text-navy ring-1 ring-navy/20">
                ←
              </button>
              <button type="button" onClick={vm.next} className="press cursor-pointer rounded-full px-4 py-2 text-[14px] text-navy ring-1 ring-navy/20">
                →
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="order-1 flex justify-center lg:order-2">
        <PhoneFrame fit="height" className="h-[min(60svh,560px)] lg:h-[min(72svh,640px)]">
          <AppScreens active={vm.step} />
        </PhoneFrame>
      </div>
      <div className="order-3 hidden lg:block">
        <div className="max-w-[30ch] rounded-[22px] bg-paper p-5">
          <p className="text-[12px] font-semibold tracking-[0.06em] text-[#8a5a00] uppercase">{copy.common.example}</p>
          <p className="mt-2 text-[14.5px] leading-relaxed text-slate">{d.flowNote}</p>
        </div>
      </div>
    </div>
    </>
  )
}

export function BaiDirectoPage() {
  const { copy } = useLocale()
  const d = copy.directo

  return (
    <>
      <PageHero
        eyebrow={d.eyebrow}
        title={d.title}
        lead={d.lead}
        source={OFFICIAL.directo}
        actions={
          <>
            <ConceptAction action={d.enter} href={OFFICIAL.directoLogin}>
              {d.enter} <Arrow />
            </ConceptAction>
            <ConceptAction action={d.stores} href={OFFICIAL.directo} variant="ghost">
              {d.stores}
            </ConceptAction>
          </>
        }
        visual={
          <div className="flex justify-center lg:justify-end">
            <PhoneFrame className="w-full max-w-[290px] rotate-[4deg] text-haze" caption={d.screens.caption}>
              <AppScreens active={0} />
            </PhoneFrame>
          </div>
        }
      />

      <Section tone="light" source={OFFICIAL.baiPaga}>
        <PaymentFlow />
      </Section>

      <Section tone="paper" source={OFFICIAL.directo}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>{d.eyebrow}</Eyebrow>
            <RevealText className="text-title font-semibold tracking-[-0.035em] text-navy">{d.features.title}</RevealText>
            <p className="mt-6 inline-flex rounded-full bg-white px-4 py-2 text-[14.5px] text-slate ring-1 ring-mist">{d.sms}</p>
          </div>
          <RevealGroup as="ul" className="grid gap-3 sm:grid-cols-2">
            {d.features.items.map((f, i) => (
              <li key={f} className="flex gap-4 rounded-[22px] bg-white p-5 text-[15.5px] leading-snug ring-1 ring-mist">
                <span className="text-[13px] text-sky-ink tabular">{String(i + 1).padStart(2, '0')}</span>
                {f}
              </li>
            ))}
          </RevealGroup>
        </div>
      </Section>
    </>
  )
}
