import type { ReactNode } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { formatKz } from '../../services/format'
import type { IconName } from '../../types/icon.type'
import { Icon } from '../ui/Icon'

const EXAMPLE_AMOUNT = 12500

function Screen({ index, active, children, title }: { index: number; active: number; children: ReactNode; title?: string }) {
  const { copy } = useLocale()
  const state = index === active ? 'on' : index < active ? 'past' : 'next'
  return (
    <div className="app-screen absolute inset-0 flex flex-col px-5 pt-12 pb-6" data-state={state} aria-hidden={state !== 'on'}>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[10px] font-semibold tracking-[0.08em] text-amber uppercase [text-shadow:0_0_0_#000]">
          <span className="rounded-full bg-amber/20 px-2 py-0.5 text-[#8a5a00]">{copy.directo.screens.exampleTag}</span>
        </span>
        <span className="text-[11px] text-slate tabular">09:41</span>
      </div>
      {title && <p className="mb-3 text-[19px] font-semibold tracking-[-0.02em] text-abyss">{title}</p>}
      {children}
    </div>
  )
}

/** Pulsing ring on the thing the person taps next. */
function Tap({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {children}
      <span className="tap-ring pointer-events-none absolute inset-0 rounded-[inherit]" aria-hidden="true" />
    </div>
  )
}

function Row({ icon, label, sub, tap = false }: { icon: IconName; label: string; sub?: string; tap?: boolean }) {
  const body = (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-mist">
      <span className="grid size-9 place-items-center rounded-xl bg-sky-100 text-sky-ink">
        <Icon name={icon} size={17} />
      </span>
      <div className="min-w-0">
        <p className="text-[13.5px] leading-tight font-medium text-abyss">{label}</p>
        {sub && <p className="mt-0.5 text-[11.5px] leading-tight text-slate">{sub}</p>}
      </div>
      <span className="ml-auto text-slate" aria-hidden="true">
        ›
      </span>
    </div>
  )
  return tap ? <Tap className="rounded-2xl">{body}</Tap> : body
}

/** Six redesigned BAI Directo screens. `active` picks the one on show. */
export function AppScreens({ active }: { active: number }) {
  const { copy, locale } = useLocale()
  const s = copy.directo.screens
  const amount = formatKz(EXAMPLE_AMOUNT, locale)

  return (
    <div className="relative h-full w-full">
      <Screen index={0} active={active}>
        <p className="text-[13px] text-slate">{s.hello}, Ana</p>
        <div className="mt-3 rounded-[22px] bg-navy p-4 text-white">
          <p className="text-[11.5px] text-haze">{s.account} ·· 2026</p>
          <p className="mt-1 text-[11.5px] text-haze">{s.balance}</p>
          <p className="mt-1 text-[24px] font-semibold tracking-[-0.02em] tabular">Kz ••• •••</p>
          <p className="mt-2 inline-flex rounded-full bg-white/10 px-2.5 py-1 text-[10.5px]">{s.tapToShow}</p>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2 text-center text-[10.5px] text-abyss">
          {(
            [
              ['arrow', s.transfer],
              ['bolt', s.kwik],
              ['pay', s.pay],
              ['cash', s.cardless],
            ] as const
          ).map(([icon, label], i) => {
            const tile = (
              <div className={`flex flex-col items-center gap-1.5 rounded-2xl p-2 ${i === 2 ? 'bg-sky text-abyss' : 'bg-white ring-1 ring-mist'}`}>
                <Icon name={icon} size={17} />
                {label}
              </div>
            )
            return i === 2 ? (
              <Tap key={label} className="rounded-2xl">
                {tile}
              </Tap>
            ) : (
              <div key={label}>{tile}</div>
            )
          })}
        </div>
        <p className="mt-5 mb-2 text-[12px] font-medium text-slate">{s.recent}</p>
        <div className="space-y-2">
          <Row icon="bolt" label="KWiK · João" sub="− Kz 5 000" />
          <Row icon="drop" label={s.water} sub="− Kz 3 200" />
        </div>
      </Screen>

      <Screen index={1} active={active} title={s.pay}>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              ['bulb', s.services, true],
              ['phone', s.topups, false],
              ['bank', s.taxes, false],
              ['school', s.schools, false],
            ] as const
          ).map(([icon, label, tap]) => {
            const tile = (
              <div className={`rounded-2xl p-3 ${tap ? 'bg-navy text-white' : 'bg-white text-abyss ring-1 ring-mist'}`}>
                <Icon name={icon} size={20} />
                <p className="mt-6 text-[13px] font-medium">{label}</p>
              </div>
            )
            return tap ? (
              <Tap key={label} className="rounded-2xl">
                {tile}
              </Tap>
            ) : (
              <div key={label}>{tile}</div>
            )
          })}
        </div>
      </Screen>

      <Screen index={2} active={active} title={s.services}>
        <p className="mb-2 text-[12px] font-medium text-slate">{s.recent}</p>
        <div className="space-y-2">
          <Row icon="bulb" label={s.power} sub={`${s.reference} 000 000 000`} tap />
          <Row icon="drop" label={s.water} sub={`${s.reference} 000 000 111`} />
          <Row icon="tv" label={s.tv} sub={`${s.reference} 000 000 222`} />
        </div>
      </Screen>

      <Screen index={3} active={active} title={s.review}>
        <div className="rounded-[22px] bg-white p-4 ring-1 ring-mist">
          <p className="text-[11.5px] text-slate">{s.amount}</p>
          <p className="text-[28px] font-semibold tracking-[-0.02em] text-abyss tabular">{amount}</p>
          <dl className="mt-4 space-y-3 text-[12.5px]">
            {[
              [s.entity, s.power],
              [s.reference, '000 000 000'],
              [s.from, `${s.account} ·· 2026`],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 border-t border-mist pt-3">
                <dt className="text-slate">{k}</dt>
                <dd className="text-right font-medium text-abyss">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Tap className="mt-auto rounded-full">
          <div className="rounded-full bg-sky py-3.5 text-center text-[14px] font-semibold text-abyss">{s.confirm}</div>
        </Tap>
      </Screen>

      <Screen index={4} active={active} title={s.code}>
        <div className="mt-2 flex justify-between gap-1.5" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} className="code-dot grid h-12 flex-1 place-items-center rounded-xl bg-white text-[20px] text-abyss ring-1 ring-mist" style={{ transitionDelay: `${i * 110}ms` }}>
              •
            </span>
          ))}
        </div>
        <p className="mt-4 rounded-2xl bg-amber/15 p-3 text-[12.5px] leading-snug text-[#6b4700]">{s.codeHint}</p>
      </Screen>

      <Screen index={5} active={active}>
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <span className="done-check grid size-20 place-items-center rounded-full bg-[#2BD4A4]">
            <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
              <path d="m11 21 6 6 13-14" fill="none" stroke="#000E23" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <p className="mt-5 text-[20px] font-semibold tracking-[-0.02em] text-abyss">{s.done}</p>
          <p className="mt-1 text-[14px] text-slate tabular">
            {amount} · {s.power}
          </p>
        </div>
        <div className="rounded-full py-3.5 text-center text-[14px] font-semibold text-navy ring-1 ring-navy/20">{s.share}</div>
      </Screen>
    </div>
  )
}
