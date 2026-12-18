import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useId, useRef } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { getRatesSnapshot } from '../../services/exchange.service'
import { formatNumber } from '../../services/format'
import { useConverterViewModel } from '../../viewmodels/useConverterViewModel'
import { Flag } from '../ui/Flag'

gsap.registerPlugin(useGSAP)

/** Indicative converter. Amount only: no account, card or personal data. */
export function CurrencyConverter() {
  const { copy, locale } = useLocale()
  const c = copy.exchange.converter
  const vm = useConverterViewModel()
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const out = useRef<HTMLOutputElement>(null)
  const shown = useRef(vm.result)
  const id = useId()
  const { rates } = getRatesSnapshot()
  const nameOf = (code: string) => (code === 'AOA' ? c.kwanza : (rates.find((r) => r.code === code)?.name[locale] ?? code))

  // The result counts to its new value.
  useGSAP(
    () => {
      const el = out.current
      if (!el) return
      const target = Number.isFinite(vm.result) ? vm.result : 0
      if (reduced) {
        el.textContent = formatNumber(target, locale)
        shown.current = target
        return
      }
      const state = { v: shown.current }
      gsap.to(state, {
        v: target,
        duration: 0.6,
        ease: 'expo.out',
        overwrite: true,
        onUpdate: () => {
          el.textContent = formatNumber(state.v, locale)
          shown.current = state.v
        },
      })
    },
    { scope: root, dependencies: [vm.result, locale, reduced] },
  )

  const swap = () => {
    if (!reduced) {
      gsap.fromTo('.cv-swap svg', { rotate: 0 }, { rotate: 180, duration: 0.5, ease: 'expo.out' })
      gsap.fromTo('.cv-from', { y: 64, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.55, ease: 'expo.out' })
      gsap.fromTo('.cv-to', { y: -64, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.55, ease: 'expo.out' })
    }
    vm.swap()
  }

  const select = (which: 'from' | 'to') => {
    const value = which === 'from' ? vm.from : vm.to
    const set = which === 'from' ? vm.setFrom : vm.setTo
    return (
      <div className={`cv-${which} relative flex items-center gap-3 rounded-[18px] bg-white px-4 py-3 ring-1 ring-mist focus-within:ring-2 focus-within:ring-sky`}>
        <Flag code={value} size={34} />
        <div className="min-w-0 flex-1">
          <label htmlFor={`${id}-${which}`} className="block text-[12px] text-slate">
            {which === 'from' ? c.from : c.to}
          </label>
          <select
            id={`${id}-${which}`}
            value={value}
            onChange={(e) => set(e.target.value)}
            className="w-full cursor-pointer appearance-none truncate bg-transparent pr-24 text-[16px] font-semibold text-navy outline-none"
          >
            {vm.codes.map((code) => (
              <option key={code} value={code}>
                {code} · {nameOf(code)}
              </option>
            ))}
          </select>
        </div>
        <svg className="pointer-events-none absolute right-4 text-slate" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>
    )
  }

  return (
    <div ref={root} className="rounded-[28px] bg-paper p-5 ring-1 ring-mist sm:p-8">
      <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-navy">{c.title}</h2>
      <div className="mt-5">
        <label htmlFor={`${id}-amount`} className="block text-[13px] text-slate">
          {c.amount}
        </label>
        <input
          id={`${id}-amount`}
          inputMode="decimal"
          autoComplete="off"
          value={vm.raw}
          onChange={(e) => vm.setAmount(e.target.value)}
          className="mt-1.5 w-full rounded-[18px] bg-white px-4 py-3.5 text-[26px] font-semibold tracking-[-0.02em] text-abyss tabular ring-1 ring-mist outline-none focus:ring-2 focus:ring-sky"
        />
      </div>
      <div className="relative mt-3 grid gap-2">
        {select('from')}
        <button
          type="button"
          onClick={swap}
          aria-label={c.swap}
          className="cv-swap press absolute top-1/2 right-14 z-10 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-navy text-white shadow-[0_8px_20px_-8px_rgb(0_45_116/0.7)] hover:bg-navy-600"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M6 2v13M6 15l-3-3M6 15l3-3M12 16V3M12 3 9 6M12 3l3 3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {select('to')}
      </div>
      <div className="mt-5 rounded-[20px] bg-navy p-5 text-white">
        <p className="text-[13px] text-haze">{c.result}</p>
        <p className="mt-1 flex items-baseline gap-2 text-[clamp(1.8rem,1.2rem+2vw,2.6rem)] leading-none font-semibold tracking-[-0.03em] tabular">
          <output ref={out} htmlFor={`${id}-amount ${id}-from ${id}-to`} aria-live="polite">
            {formatNumber(vm.result, locale)}
          </output>
          <span className="text-[0.55em] text-sky">{vm.to}</span>
        </p>
      </div>
      <p className="mt-4 text-[12.5px] leading-relaxed text-slate">{c.note}</p>
    </div>
  )
}
