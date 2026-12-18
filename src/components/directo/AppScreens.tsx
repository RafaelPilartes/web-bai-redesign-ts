import { type ReactNode, useEffect, useState } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import type { IconName } from '../../types/icon.type'
import { Icon } from '../ui/Icon'

const BAND = 'linear-gradient(140deg,#001A48 0%,#002D74 38%,#0B5BB5 78%,#0A8FD0 100%)'
const SHEET_INDEX = 5

type ScreenState = 'on' | 'past' | 'next' | 'under'

function stateFor(index: number, active: number): ScreenState {
  if (index === active) return 'on'
  if (index === SHEET_INDEX - 1 && active === SHEET_INDEX) return 'under'
  return index < active ? 'past' : 'next'
}

/** Status bar drawn in SVG: time, signal, Wi-Fi and battery. */
function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div className={`flex h-[50px] items-center justify-between pt-[4px] pr-[20px] pl-[30px] ${light ? 'text-white' : 'text-abyss'}`}>
      <span className="w-[54px] text-[14.5px] font-semibold tracking-[-0.01em] tabular">9:41</span>
      <span className="flex items-center justify-end gap-[4px]">
        <svg width="17" height="11" viewBox="0 0 17 11" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={i * 4.5} y={8 - i * 2.4} width="3" height={3 + i * 2.4} rx="0.8" fill="currentColor" />
          ))}
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11" aria-hidden="true">
          <path d="M7.5 10.2 5.4 8a3 3 0 0 1 4.2 0L7.5 10.2Z" fill="currentColor" />
          <path d="M3.4 6.1a5.8 5.8 0 0 1 8.2 0M1.2 3.9a8.9 8.9 0 0 1 12.6 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" aria-hidden="true">
          <rect x="0.6" y="0.6" width="21" height="10.8" rx="3.2" fill="none" stroke="currentColor" strokeOpacity="0.45" />
          <rect x="2.2" y="2.2" width="14.5" height="7.6" rx="1.8" fill="currentColor" />
          <path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4Z" fill="currentColor" fillOpacity="0.5" />
        </svg>
      </span>
    </div>
  )
}

function Screen({ index, active, children, sheet = false }: { index: number; active: number; children: ReactNode; sheet?: boolean }) {
  const state = stateFor(index, active)
  return (
    <div className={sheet ? 'app-sheet absolute inset-0' : 'app-screen absolute inset-0 flex flex-col bg-paper'} data-state={state} aria-hidden={state !== 'on'}>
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

/** Blue header band with back button, title and the step ring, as in the real app. */
function FlowHeader({ title, step }: { title: string; step: number }) {
  const { copy } = useLocale()
  const s = copy.directo.screens
  const c = 2 * Math.PI * 11
  return (
    <div className="pb-[30px] text-white" style={{ background: BAND }}>
      <StatusBar light />
      <div className="flex items-center gap-[10px] px-[16px] pt-[2px]">
        <span className="grid size-[32px] place-items-center rounded-full bg-white/14">
          <Icon name="back" size={16} strokeWidth={2} />
        </span>
        <p className="flex-1 text-[16px] font-semibold tracking-[-0.015em]">{s.transfer}</p>
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <circle cx="15" cy="15" r="11" fill="none" stroke="rgb(255 255 255 / 0.25)" strokeWidth="2.5" />
          <circle cx="15" cy="15" r="11" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - step / 4)} transform="rotate(-90 15 15)" />
          <text x="15" y="18.5" textAnchor="middle" fill="#fff" style={{ font: '600 10px "Rubik Variable", sans-serif' }}>
            {step}
          </text>
        </svg>
      </div>
      <p className="mt-[14px] px-[18px] text-[11px] text-white/70">
        {s.step} {step} {s.of} 4
      </p>
      <p className="px-[18px] text-[19px] leading-tight font-semibold tracking-[-0.02em]">{title}</p>
    </div>
  )
}

/** White sheet that overlaps the band, like the real app. */
function Sheet({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`relative -mt-[18px] flex flex-1 flex-col rounded-t-[22px] bg-paper ${className}`}>{children}</div>
}

function TabBar() {
  const { copy } = useLocale()
  const t = copy.directo.screens.tabs
  const items: [IconName, string, boolean][] = [
    ['home', t.home, true],
    ['card', t.cards, false],
    ['receipt', t.pay, false],
    ['more', t.more, false],
  ]
  return (
    <div className="mt-auto flex h-[74px] items-start justify-around border-t border-mist bg-white px-3 pt-[9px]">
      {items.map(([icon, label, on]) => (
        <span key={label} className={`flex w-[56px] flex-col items-center gap-[3px] text-[10.5px] font-medium ${on ? 'text-sky-ink' : 'text-slate/80'}`}>
          <Icon name={icon} size={21} strokeWidth={on ? 2 : 1.7} />
          {label}
        </span>
      ))}
    </div>
  )
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', 'del']
const TYPING = ['0', '2', '25', '250', '2 500', '25 000']
const TYPED_KEYS = ['', '2', '5', '0', '0', '0']

/** The amount types itself while its screen is on show. */
function useTyping(on: boolean, done: boolean, reduced: boolean) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!on || reduced) return
    setI(0)
    let n = 0
    const t = window.setInterval(() => {
      n = Math.min(TYPING.length - 1, n + 1)
      setI(n)
      if (n === TYPING.length - 1) window.clearInterval(t)
    }, 300)
    return () => window.clearInterval(t)
  }, [on, reduced])
  if (reduced || done) return TYPING.length - 1
  return on ? i : 0
}

/** Seven redesigned BAI Directo screens for one KWiK transfer. `active` picks the one on show. */
export function AppScreens({ active }: { active: number }) {
  const { copy, locale } = useLocale()
  const s = copy.directo.screens
  const reduced = useReducedMotion()
  const typed = useTyping(active === 3, active > 3, reduced)
  const amountText = locale === 'en' ? TYPING[typed].replace(' ', ',') : TYPING[typed]
  const amountFull = locale === 'en' ? 'Kz 25,000.00' : 'Kz 25 000,00'
  const maria = s.people[0]

  return (
    <div className="relative h-full w-full overflow-hidden font-sans">
      {/* 1 · Home */}
      <Screen index={0} active={active}>
        <div className="px-[18px] pb-[64px] text-white" style={{ background: BAND }}>
          <div className="-mx-[18px]">
            <StatusBar light />
          </div>
          <div className="flex items-center justify-between pt-[2px]">
            <div className="flex items-center gap-[10px]">
              <span className="grid size-[36px] place-items-center rounded-full bg-white/16 text-[12.5px] font-semibold ring-1 ring-white/25">AM</span>
              <span>
                <span className="block text-[11.5px] leading-none text-white/75">{s.greeting}</span>
                <span className="mt-[3px] block text-[16px] leading-none font-semibold">{s.name}</span>
              </span>
            </div>
            <span className="relative grid size-[34px] place-items-center rounded-full bg-white/14">
              <Icon name="bell" size={17} />
              <span className="absolute top-[7px] right-[8px] size-[7px] rounded-full bg-[#FF5A5F] ring-2 ring-[#0B5BB5]" />
            </span>
          </div>
          <p className="mt-[18px] text-[11px] text-white/75">
            {s.account} · •• 2026
          </p>
          <p className="text-[11px] text-white/75">{s.balance}</p>
          <div className="mt-[4px] flex items-center gap-[10px]">
            <p className="text-[27px] leading-none font-semibold tracking-[-0.02em] tabular">Kz ••• •••,••</p>
            <span className="inline-flex items-center gap-[5px] rounded-full bg-white/14 px-[9px] py-[5px] text-[10.5px] font-medium">
              <Icon name="eyeOff" size={13} />
              {s.show}
            </span>
          </div>
        </div>
        <Sheet className="-mt-[44px] bg-transparent">
          <div className="mx-[14px] grid grid-cols-4 gap-[6px] rounded-[20px] bg-white p-[8px] shadow-[0_10px_24px_-14px_rgb(0_14_35/0.45)]">
            {(
              [
                ['arrow', s.transfer],
                ['bolt', s.kwik],
                ['receipt', s.pay],
                ['more', s.more],
              ] as const
            ).map(([icon, label], i) => {
              const tile = (
                <span className={`flex flex-col items-center gap-[6px] rounded-[14px] px-0 py-[9px] text-[10px] font-medium tracking-[-0.01em] ${i === 0 ? 'bg-sky text-abyss' : 'text-abyss'}`}>
                  <span className={`grid size-[30px] place-items-center rounded-full ${i === 0 ? 'bg-white/35' : 'bg-sky-100 text-sky-ink'}`}>
                    <Icon name={icon} size={16} />
                  </span>
                  {label}
                </span>
              )
              return i === 0 ? (
                <Tap key={label} className="rounded-[14px]">
                  {tile}
                </Tap>
              ) : (
                <span key={label}>{tile}</span>
              )
            })}
          </div>
          <div className="mx-[18px] mt-[16px] mb-[8px] flex items-baseline justify-between">
            <p className="text-[13px] font-semibold text-abyss">{s.recent}</p>
            <p className="text-[11.5px] font-medium text-sky-ink">{s.seeAll}</p>
          </div>
          <div className="mx-[14px] divide-y divide-mist rounded-[18px] bg-white px-[12px]">
            {s.moves.map((m) => (
              <div key={m.title} className="flex items-center gap-[11px] py-[10px]">
                <span className={`grid size-[32px] place-items-center rounded-full ${m.in ? 'bg-sky-100 text-sky-ink' : 'bg-paper text-slate'}`}>
                  <Icon name={m.icon as IconName} size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium text-abyss">{m.title}</span>
                  <span className="block truncate text-[11px] text-slate">{m.when}</span>
                </span>
                <span className={`text-[12px] font-semibold tabular ${m.in ? 'text-sky-ink' : 'text-abyss'}`}>{m.amount}</span>
              </div>
            ))}
          </div>
          <TabBar />
        </Sheet>
      </Screen>

      {/* 2 · Transfer type */}
      <Screen index={1} active={active}>
        <FlowHeader title={s.typeTitle} step={1} />
        <Sheet>
          <div className="space-y-[8px] px-[14px] pt-[16px]">
            {s.types.map((t, i) => {
              const row = (
                <div className={`flex items-center gap-[12px] rounded-[16px] bg-white px-[12px] py-[12px] ${i === 0 ? 'ring-2 ring-sky' : 'ring-1 ring-mist'}`}>
                  <span className={`grid size-[36px] place-items-center rounded-[12px] ${i === 0 ? 'bg-sky text-abyss' : 'bg-sky-100 text-sky-ink'}`}>
                    <Icon name={i === 0 ? 'bolt' : i === 3 ? 'arrow' : 'bank'} size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-[6px] text-[13.5px] font-semibold text-abyss">
                      {t.t}
                      {t.badge && <span className="rounded-full bg-sky-100 px-[6px] py-[1px] text-[9.5px] font-semibold text-sky-ink">{t.badge}</span>}
                    </span>
                    <span className="block text-[11px] leading-snug text-slate">{t.d}</span>
                  </span>
                  <Icon name="chevron" size={15} className="text-slate/60" />
                </div>
              )
              return i === 0 ? (
                <Tap key={t.t} className="rounded-[16px]">
                  {row}
                </Tap>
              ) : (
                <div key={t.t}>{row}</div>
              )
            })}
          </div>
        </Sheet>
      </Screen>

      {/* 3 · Who */}
      <Screen index={2} active={active}>
        <FlowHeader title={s.whoTitle} step={2} />
        <Sheet>
          <div className="mx-[14px] mt-[16px] flex h-[40px] items-center gap-[8px] rounded-[13px] bg-white px-[12px] text-[12.5px] text-slate/80 ring-1 ring-mist">
            <Icon name="search" size={16} />
            {s.search}
          </div>
          <p className="mx-[18px] mt-[16px] mb-[8px] text-[12px] font-semibold text-slate">{s.saved}</p>
          <div className="mx-[14px] space-y-[7px]">
            {s.people.map((p, i) => {
              const row = (
                <div className="flex items-center gap-[11px] rounded-[16px] bg-white px-[12px] py-[10px] ring-1 ring-mist">
                  <span className={`grid size-[34px] place-items-center rounded-full text-[12px] font-semibold ${i === 0 ? 'bg-navy text-white' : 'bg-sky-100 text-navy'}`}>{p.i}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-medium text-abyss">{p.n}</span>
                    <span className="block text-[11px] text-slate tabular">{p.d}</span>
                  </span>
                  <Icon name="chevron" size={15} className="text-slate/60" />
                </div>
              )
              return i === 0 ? (
                <Tap key={p.n} className="rounded-[16px]">
                  {row}
                </Tap>
              ) : (
                <div key={p.n}>{row}</div>
              )
            })}
          </div>
        </Sheet>
      </Screen>

      {/* 4 · Amount */}
      <Screen index={3} active={active}>
        <FlowHeader title={s.amountTitle} step={3} />
        <Sheet>
          <div className="mx-[14px] mt-[14px] flex items-center gap-[10px] rounded-[16px] bg-white px-[12px] py-[9px] ring-1 ring-mist">
            <span className="grid size-[30px] place-items-center rounded-full bg-navy text-[11px] font-semibold text-white">{maria.i}</span>
            <span className="text-[12.5px] font-medium text-abyss">{maria.n}</span>
            <span className="ml-auto rounded-full bg-sky-100 px-[7px] py-[2px] text-[10px] font-semibold text-sky-ink">KWiK</span>
          </div>
          <div className="mt-[14px] text-center">
            <p className="text-[34px] leading-none font-semibold tracking-[-0.03em] text-abyss tabular">
              <span className="text-[18px] text-slate">Kz </span>
              {amountText}
              <span className="text-slate/50">{locale === 'en' ? '.00' : ',00'}</span>
              {active === 3 && typed < TYPING.length - 1 && <span className="caret ml-[2px] inline-block h-[28px] w-[2px] translate-y-[3px] bg-sky" />}
            </p>
            <p className="mt-[6px] text-[11.5px] text-slate tabular">{s.available}</p>
            <p className="mx-auto mt-[8px] inline-block rounded-full bg-white px-[10px] py-[4px] text-[11px] text-slate ring-1 ring-mist">{s.note}</p>
          </div>
          <div className="mt-auto">
            <div className="px-[14px] pb-[8px]">
              <span className={`block rounded-full py-[12px] text-center text-[14px] font-semibold transition-colors duration-300 ${typed === TYPING.length - 1 ? 'bg-sky text-abyss' : 'bg-mist text-slate'}`}>{s.continue}</span>
            </div>
            <div className="grid grid-cols-3 gap-[5px] bg-[#E6EAF1] px-[8px] pt-[7px] pb-[28px]">
              {KEYS.map((k) => (
                <span
                  key={k}
                  className={`grid h-[38px] place-items-center rounded-[9px] text-[19px] text-abyss transition-colors duration-150 ${
                    k !== 'del' && k !== ',' ? 'bg-white shadow-[0_1px_0_rgb(0_14_35/0.18)]' : ''
                  } ${active === 3 && TYPED_KEYS[typed] === k ? '!bg-sky-100' : ''}`}
                >
                  {k === 'del' ? <Icon name="backspace" size={19} /> : k}
                </span>
              ))}
            </div>
          </div>
        </Sheet>
      </Screen>

      {/* 5 · Review */}
      <Screen index={4} active={active}>
        <FlowHeader title={s.confirmTitle} step={4} />
        <Sheet>
          <div className="mx-[14px] mt-[16px] rounded-[20px] bg-white p-[16px] ring-1 ring-mist">
            <p className="text-center text-[30px] leading-none font-semibold tracking-[-0.03em] text-abyss tabular">{amountFull}</p>
            <dl className="mt-[14px] text-[12.5px]">
              {[
                [s.to, maria.n],
                [s.via, s.viaValue],
                [s.from, `${s.account} •• 2026`],
                [s.fee, s.feeValue],
                [s.when, s.whenValue],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 border-t border-mist py-[9px]">
                  <dt className="text-slate">{k}</dt>
                  <dd className="text-right font-medium text-abyss">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-auto px-[14px] pb-[34px]">
            <Tap className="rounded-full">
              <span className="flex items-center justify-center gap-[8px] rounded-full bg-sky py-[13px] text-[14px] font-semibold text-abyss">
                <Fingerprint size={18} />
                {s.confirmBio}
              </span>
            </Tap>
          </div>
        </Sheet>
      </Screen>

      {/* 6 · Biometric sheet over the review */}
      <Screen index={5} active={active} sheet>
        <div className="sheet-scrim absolute inset-0 bg-abyss/45" />
        <div className="sheet-panel absolute inset-x-0 bottom-0 rounded-t-[26px] bg-white px-[20px] pt-[10px] pb-[36px] text-center">
          <span className="mx-auto block h-[5px] w-[38px] rounded-full bg-mist" />
          <p className="mt-[16px] text-[16px] font-semibold text-abyss">{s.bioTitle}</p>
          <div className="bio-scan relative mx-auto mt-[18px] grid size-[86px] place-items-center rounded-full bg-sky-100 text-sky-ink">
            <Fingerprint size={46} />
            <span className="bio-line absolute inset-x-[14px] h-[2px] rounded-full bg-sky" />
          </div>
          <p className="mt-[14px] text-[12.5px] text-slate">{s.bioHint}</p>
          <p className="mt-[16px] text-[12px] font-medium text-sky-ink">{s.bioAlt}</p>
        </div>
      </Screen>

      {/* 7 · Sent */}
      <Screen index={6} active={active}>
        <div className="flex flex-1 flex-col" style={{ background: 'linear-gradient(180deg,#EAF4FC,#F4F6FA 45%)' }}>
          <StatusBar />
          <div className="flex flex-col items-center px-[18px] pt-[26px] text-center">
            <svg className="done-mark" width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
              <circle className="done-ring" cx="42" cy="42" r="36" fill="none" stroke="#00A1E0" strokeWidth="5" strokeLinecap="round" />
              <circle cx="42" cy="42" r="29" fill="#00A1E0" className="done-fill" />
              <path className="done-tick" d="m29 43 9 9 17-19" fill="none" stroke="#000E23" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <circle key={i} className="done-spark" cx={42 + Math.cos((i * Math.PI) / 3) * 40} cy={42 + Math.sin((i * Math.PI) / 3) * 40} r="2.5" fill="#00A1E0" style={{ transitionDelay: `${700 + i * 40}ms` }} />
              ))}
            </svg>
            <p className="mt-[14px] text-[13px] font-medium text-sky-ink">{s.done}</p>
            <p className="mt-[4px] text-[29px] leading-none font-semibold tracking-[-0.03em] text-abyss tabular">{amountFull}</p>
            <p className="mt-[8px] text-[12.5px] text-slate">{s.doneSub}</p>
          </div>
          <dl className="mx-[14px] mt-[18px] rounded-[18px] bg-white px-[14px] text-[12.5px] ring-1 ring-mist">
            {[
              [s.to, maria.n],
              [s.via, s.viaValue],
              [s.date, s.dateValue],
              [s.operation, s.operationValue],
            ].map(([k, v], i) => (
              <div key={k} className={`flex justify-between gap-3 py-[10px] ${i ? 'border-t border-mist' : ''}`}>
                <dt className="text-slate">{k}</dt>
                <dd className="text-right font-medium text-abyss tabular">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto space-y-[8px] px-[14px] pb-[34px]">
            <span className="flex items-center justify-center gap-[7px] rounded-full bg-navy py-[13px] text-[14px] font-semibold text-white">
              <Icon name="share" size={16} />
              {s.share}
            </span>
            <span className="block rounded-full py-[12px] text-center text-[13.5px] font-medium text-navy ring-1 ring-navy/20">{s.backHome}</span>
          </div>
        </div>
      </Screen>
    </div>
  )
}

function Fingerprint({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        d="M6.2 6.4A8 8 0 0 1 20 12v1.5M4 13.5V12a8 8 0 0 1 .6-3M8 12a4 4 0 0 1 8 0v1.5c0 2.6-.7 5-2 7M8 12v1.5c0 2-.5 3.9-1.4 5.6M12 12v1.5c0 3-1 5.8-2.6 8M17.6 19c.5-1 .9-2.1 1.2-3.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}
