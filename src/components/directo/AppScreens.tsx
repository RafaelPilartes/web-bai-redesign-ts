import type { ReactNode } from 'react'
import { useLocale } from '../../hooks/useLocale'
import type { IconName } from '../../types/icon.type'
import { Icon } from '../ui/Icon'

/** Status bar drawn in SVG: time, signal, Wi-Fi and battery. */
function StatusBar({ dark = false }: { dark?: boolean }) {
  const c = dark ? '#ffffff' : '#000E23'
  return (
    <div className="flex h-[50px] items-center justify-between pt-[4px] pr-[20px] pl-[30px]" style={{ color: c }}>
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
          <rect x="0.6" y="0.6" width="21" height="10.8" rx="3.2" fill="none" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="2.2" y="2.2" width="14.5" height="7.6" rx="1.8" fill="currentColor" />
          <path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4Z" fill="currentColor" fillOpacity="0.5" />
        </svg>
      </span>
    </div>
  )
}

function Screen({ index, active, children, dark = false }: { index: number; active: number; children: ReactNode; dark?: boolean }) {
  const state = index === active ? 'on' : index < active ? 'past' : 'next'
  return (
    <div className={`app-screen absolute inset-0 flex flex-col ${dark ? 'bg-navy' : 'bg-paper'}`} data-state={state} aria-hidden={state !== 'on'}>
      <StatusBar dark={dark} />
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

function NavBar({ title }: { title: string }) {
  return (
    <div className="flex h-[44px] items-center gap-2 px-[14px]">
      <span className="grid size-[32px] place-items-center rounded-full bg-white text-navy shadow-[0_1px_2px_rgb(0_14_35/0.08)]">
        <Icon name="back" size={17} strokeWidth={2} />
      </span>
      <p className="text-[16px] font-semibold tracking-[-0.015em] text-abyss">{title}</p>
    </div>
  )
}

function TabBar({ active }: { active: 'home' | 'pay' }) {
  const { copy } = useLocale()
  const t = copy.directo.screens.tabs
  const items: [IconName, string, boolean][] = [
    ['home', t.home, active === 'home'],
    ['card', t.cards, false],
    ['receipt', t.pay, active === 'pay'],
    ['more', t.more, false],
  ]
  return (
    <div className="mt-auto flex h-[74px] items-start justify-around border-t border-mist bg-white/95 px-3 pt-[9px]">
      {items.map(([icon, label, on]) => (
        <span key={label} className={`flex w-[56px] flex-col items-center gap-[3px] text-[10.5px] font-medium ${on ? 'text-sky-ink' : 'text-slate/80'}`}>
          <Icon name={icon} size={21} strokeWidth={on ? 2 : 1.7} />
          {label}
        </span>
      ))}
    </div>
  )
}

function Row({ icon, title, sub, right, tap = false, tone = 'sky' }: { icon: IconName; title: string; sub: string; right?: ReactNode; tap?: boolean; tone?: 'sky' | 'mint' }) {
  const body = (
    <div className="flex items-center gap-[11px] rounded-[16px] bg-white px-[12px] py-[10px] shadow-[0_1px_2px_rgb(0_14_35/0.05)] ring-1 ring-mist">
      <span className={`grid size-[34px] place-items-center rounded-[11px] ${tone === 'mint' ? 'bg-[#E3F7F0] text-[#0E7A5C]' : 'bg-sky-100 text-sky-ink'}`}>
        <Icon name={icon} size={17} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] leading-[1.25] font-medium text-abyss">{title}</span>
        <span className="mt-[2px] block truncate text-[11px] leading-[1.2] text-slate tabular">{sub}</span>
      </span>
      {right ?? <Icon name="chevron" size={15} className="text-slate/60" />}
    </div>
  )
  return tap ? <Tap className="rounded-[16px]">{body}</Tap> : body
}

/** Six redesigned BAI Directo screens. `active` picks the one on show. */
export function AppScreens({ active }: { active: number }) {
  const { copy } = useLocale()
  const s = copy.directo.screens
  const amount = copy.meta.lang === 'en' ? 'Kz 12,500.00' : 'Kz 12 500,00'
  const ref = '254 118 903'

  const actions: [IconName, string][] = [
    ['arrow', s.transfer],
    ['bolt', s.kwik],
    ['pay', s.pay],
    ['cash', s.cardless],
  ]
  const categories: [IconName, string][] = [
    ['bulb', s.categories.services],
    ['phone', s.categories.topups],
    ['bank', s.categories.taxes],
    ['school', s.categories.schools],
    ['tv', s.categories.tv],
    ['receipt', s.categories.reference],
  ]

  return (
    <div className="relative h-full w-full font-sans">
      {/* 1 · Home */}
      <Screen index={0} active={active}>
        <div className="flex items-center justify-between px-[18px] pt-[4px]">
          <div className="flex items-center gap-[10px]">
            <span className="grid size-[36px] place-items-center rounded-full bg-navy text-[12.5px] font-semibold text-white">AM</span>
            <span>
              <span className="block text-[11.5px] leading-none text-slate">{s.greeting}</span>
              <span className="mt-[3px] block text-[16px] leading-none font-semibold tracking-[-0.015em] text-abyss">{s.name}</span>
            </span>
          </div>
          <span className="relative grid size-[34px] place-items-center rounded-full bg-white text-navy shadow-[0_1px_2px_rgb(0_14_35/0.08)]">
            <Icon name="bell" size={17} />
            <span className="absolute top-[7px] right-[8px] size-[7px] rounded-full bg-[#E5484D] ring-2 ring-white" />
          </span>
        </div>
        <div className="mx-[18px] mt-[14px] overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#0B3F94,#002D74_55%,#001A48)] p-[16px] text-white shadow-[0_10px_24px_-12px_rgb(0_45_116/0.7)]">
          <div className="flex items-center justify-between text-[11px] text-haze">
            <span>{s.account}</span>
            <span className="tabular">•• 2026</span>
          </div>
          <p className="mt-[14px] text-[11px] text-haze">{s.balance}</p>
          <div className="mt-[3px] flex items-center justify-between">
            <p className="text-[25px] leading-none font-semibold tracking-[-0.02em] tabular">Kz ••• •••,••</p>
            <Icon name="eyeOff" size={19} className="text-white/80" />
          </div>
          <span className="mt-[14px] inline-flex rounded-full bg-white/12 px-[10px] py-[5px] text-[10.5px] font-medium">{s.show}</span>
        </div>
        <div className="mx-[18px] mt-[12px] grid grid-cols-4 gap-[8px]">
          {actions.map(([icon, label], i) => {
            const tile = (
              <span className={`flex flex-col items-center gap-[6px] rounded-[15px] px-1 py-[10px] text-[10.5px] font-medium ${i === 2 ? 'bg-sky text-abyss' : 'bg-white text-abyss ring-1 ring-mist'}`}>
                <Icon name={icon} size={19} />
                {label}
              </span>
            )
            return i === 2 ? (
              <Tap key={label} className="rounded-[15px]">
                {tile}
              </Tap>
            ) : (
              <span key={label}>{tile}</span>
            )
          })}
        </div>
        <div className="mx-[18px] mt-[14px] mb-[7px] flex items-baseline justify-between">
          <p className="text-[13px] font-semibold text-abyss">{s.recent}</p>
          <p className="text-[11.5px] font-medium text-sky-ink">{s.seeAll}</p>
        </div>
        <div className="mx-[18px] space-y-[6px]">
          {s.moves.map((m) => (
            <Row
              key={m.title}
              icon={m.icon as IconName}
              tone={m.in ? 'mint' : 'sky'}
              title={m.title}
              sub={m.when}
              right={<span className={`text-[12px] font-semibold tabular ${m.in ? 'text-[#0E7A5C]' : 'text-abyss'}`}>{m.amount}</span>}
            />
          ))}
        </div>
        <TabBar active="home" />
      </Screen>

      {/* 2 · Pay */}
      <Screen index={1} active={active}>
        <NavBar title={s.pay} />
        <div className="mx-[18px] mt-[10px] grid grid-cols-3 gap-[8px]">
          {categories.map(([icon, label], i) => {
            const tile = (
              <span className={`flex h-[84px] flex-col justify-between rounded-[16px] p-[11px] text-[11.5px] leading-[1.2] font-medium ${i === 0 ? 'bg-navy text-white' : 'bg-white text-abyss ring-1 ring-mist'}`}>
                <Icon name={icon} size={20} />
                {label}
              </span>
            )
            return i === 0 ? (
              <Tap key={label} className="rounded-[16px]">
                {tile}
              </Tap>
            ) : (
              <span key={label}>{tile}</span>
            )
          })}
        </div>
        <p className="mx-[18px] mt-[20px] mb-[8px] text-[13px] font-semibold text-abyss">{s.frequent}</p>
        <div className="mx-[18px] space-y-[7px]">
          <Row icon="bulb" title={s.power} sub={`${s.reference} ${ref}`} right={<span className="text-[11px] text-slate">{s.lastPaid}</span>} />
          <Row icon="drop" title={s.water} sub={`${s.reference} 310 772 045`} />
          <Row icon="tv" title={s.tv} sub={`${s.reference} 778 102 336`} />
        </div>
        <TabBar active="pay" />
      </Screen>

      {/* 3 · Payee */}
      <Screen index={2} active={active}>
        <NavBar title={s.services} />
        <div className="mx-[18px] mt-[10px] flex h-[40px] items-center gap-[8px] rounded-[13px] bg-white px-[12px] text-[12.5px] text-slate/80 ring-1 ring-mist">
          <Icon name="search" size={16} />
          {s.searchPlaceholder}
        </div>
        <p className="mx-[18px] mt-[18px] mb-[8px] text-[13px] font-semibold text-abyss">{s.recentEntities}</p>
        <div className="mx-[18px] space-y-[7px]">
          <Row icon="bulb" title={s.power} sub={`${s.reference} ${ref}`} tap />
          <Row icon="drop" title={s.water} sub={`${s.reference} 310 772 045`} />
          <Row icon="tv" title={s.tv} sub={`${s.reference} 778 102 336`} />
          <Row icon="school" title={s.school} sub={`${s.reference} 402 551 870`} />
        </div>
        <TabBar active="pay" />
      </Screen>

      {/* 4 · Review */}
      <Screen index={3} active={active}>
        <NavBar title={s.review} />
        <div className="mx-[18px] mt-[10px] rounded-[20px] bg-white p-[16px] ring-1 ring-mist">
          <p className="text-[11.5px] text-slate">{s.amountLabel}</p>
          <p className="mt-[4px] text-[29px] leading-none font-semibold tracking-[-0.025em] text-abyss tabular">{amount}</p>
          <dl className="mt-[16px] text-[12.5px]">
            {[
              [s.entity, s.power],
              [s.reference, ref],
              [s.from, `${s.account} •• 2026`],
              [s.date, s.dateValue],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 border-t border-mist py-[10px]">
                <dt className="text-slate">{k}</dt>
                <dd className="text-right font-medium text-abyss tabular">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mx-[18px] mt-[12px] flex gap-[8px] text-[11.5px] leading-[1.35] text-slate">
          <Icon name="shield" size={15} className="mt-px text-sky-ink" />
          {s.checkNote}
        </p>
        <div className="mt-auto px-[18px] pb-[34px]">
          <Tap className="rounded-full">
            <span className="block rounded-full bg-sky py-[14px] text-center text-[14.5px] font-semibold text-abyss">{s.confirm}</span>
          </Tap>
        </div>
      </Screen>

      {/* 5 · Code */}
      <Screen index={4} active={active}>
        <NavBar title={s.code} />
        <p className="mx-[18px] mt-[8px] text-[12.5px] leading-[1.4] text-slate">{s.codeSent}</p>
        <div className="mx-[18px] mt-[14px] grid grid-cols-6 gap-[6px]" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              className={`code-dot grid h-[46px] place-items-center rounded-[12px] bg-white text-[20px] text-abyss ${i === 4 ? 'ring-2 ring-sky' : 'ring-1 ring-mist'}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {i < 4 ? '•' : i === 4 ? <span className="caret h-[20px] w-[1.5px] bg-sky" /> : ''}
            </span>
          ))}
        </div>
        <p className="mx-[18px] mt-[12px] flex items-center gap-[7px] rounded-[12px] bg-amber/18 px-[11px] py-[9px] text-[11.5px] font-medium text-[#6b4700]">
          <Icon name="shield" size={15} />
          {s.codeHint}
        </p>
        <p className="mx-[18px] mt-[10px] text-[11.5px] text-slate tabular">{s.resend}</p>
        <div className="mt-auto grid grid-cols-3 gap-y-[2px] bg-[#E6EAF1] px-[8px] pt-[8px] pb-[30px]">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((k, i) => (
            <span
              key={i}
              className={`mx-[3px] my-[3px] grid h-[42px] place-items-center rounded-[9px] text-[20px] text-abyss ${k && k !== 'del' ? 'bg-white shadow-[0_1px_0_rgb(0_14_35/0.18)]' : ''}`}
            >
              {k === 'del' ? <Icon name="backspace" size={20} /> : k}
            </span>
          ))}
        </div>
      </Screen>

      {/* 6 · Done */}
      <Screen index={5} active={active}>
        <div className="flex flex-col items-center px-[18px] pt-[30px] text-center">
          <span className="done-check grid size-[66px] place-items-center rounded-full bg-[#2BD4A4] shadow-[0_10px_24px_-10px_rgb(43_212_164/0.8)]">
            <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
              <path d="m11 21 6 6 13-14" fill="none" stroke="#000E23" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <p className="mt-[16px] text-[18px] font-semibold tracking-[-0.02em] text-abyss">{s.done}</p>
          <p className="mt-[4px] text-[27px] leading-none font-semibold tracking-[-0.025em] text-abyss tabular">{amount}</p>
        </div>
        <dl className="mx-[18px] mt-[18px] rounded-[18px] bg-white px-[14px] text-[12.5px] ring-1 ring-mist">
          {[
            [s.entity, s.power],
            [s.reference, ref],
            [s.date, `${s.dateValue} · 09:41`],
            [s.operation, s.operationValue],
          ].map(([k, v], i) => (
            <div key={k} className={`flex justify-between gap-3 py-[10px] ${i ? 'border-t border-mist' : ''}`}>
              <dt className="text-slate">{k}</dt>
              <dd className="text-right font-medium text-abyss tabular">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto space-y-[8px] px-[18px] pb-[34px]">
          <span className="flex items-center justify-center gap-[7px] rounded-full bg-navy py-[13px] text-[14px] font-semibold text-white">
            <Icon name="share" size={16} />
            {s.share}
          </span>
          <span className="block rounded-full py-[12px] text-center text-[13.5px] font-medium text-navy ring-1 ring-navy/20">{s.backHome}</span>
        </div>
      </Screen>
    </div>
  )
}
