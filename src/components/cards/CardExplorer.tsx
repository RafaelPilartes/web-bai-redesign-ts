import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { type CSSProperties, useLayoutEffect, useRef } from 'react'
import { OFFICIAL } from '../../constants/site'
import { useLocale } from '../../hooks/useLocale'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { keepTogether } from '../../services/format'
import type { CardFilter } from '../../types/card.type'
import { useCardsViewModel } from '../../viewmodels/useCardsViewModel'
import { Eyebrow } from '../ui/Badge'
import { ConceptAction } from '../ui/Button'
import { ConceptNote } from '../ui/ConceptNote'
import { Container } from '../ui/Container'
import { RevealText } from '../ui/Reveal'
import { CardComparator } from './CardComparator'
import { CardStage } from './CardStage'
import { CardThumb } from './CardThumb'

gsap.registerPlugin(useGSAP, Flip)

const FILTERS: CardFilter[] = ['all', 'debit', 'credit', 'prepaid']

/**
 * Card list with filters (animated with Flip), the 3D card, details and the comparator.
 * It owns its section because the chosen card's colour tints this section and nothing else.
 */
export function CardExplorer() {
  const { copy, locale } = useLocale()
  const c = copy.personal.cards
  const vm = useCardsViewModel()
  const reduced = useReducedMotion()
  const listRef = useRef<HTMLUListElement>(null)
  const flipState = useRef<Flip.FlipState | null>(null)

  const changeFilter = (f: CardFilter) => {
    if (listRef.current && !reduced) flipState.current = Flip.getState(listRef.current.querySelectorAll('[data-card]'))
    vm.setFilter(f)
  }

  // Layout change from the filter: items glide to their new places, newcomers fade in.
  useLayoutEffect(() => {
    if (!flipState.current) return
    Flip.from(flipState.current, {
      duration: 0.55,
      ease: 'power3.inOut',
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'expo.out' }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.96, duration: 0.2 }),
    })
    flipState.current = null
  }, [vm.filter])

  const s = vm.selected

  return (
    <section id="cartoes" aria-labelledby="h-cartoes" className="tinted grain relative text-white" style={{ '--tint': s.look.pageTint } as CSSProperties}>
      <Container className="relative z-10 py-24 sm:py-32">
        <div className="mb-12 max-w-[720px]">
          <Eyebrow tone="dark">{copy.personal.sub.cards}</Eyebrow>
          <RevealText id="h-cartoes" className="text-title font-semibold tracking-[-0.035em]">
            {copy.home.cards.title}
          </RevealText>
          <p className="mt-5 text-[17px] leading-relaxed text-white/75">{c.lead}</p>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          {/* Card and details, sticky on desktop */}
          <div className="lg:sticky lg:top-[calc(var(--strip-h)+var(--header-h)+24px)] lg:self-start">
            <div className="relative h-[240px] sm:h-[360px]">
              <CardStage card={s} fill={0.92} className="absolute inset-0" />
            </div>
            <div className="mt-4 rounded-[28px] bg-white/[0.06] p-6 ring-1 ring-white/10 ring-inset sm:p-7" aria-live="polite">
              <p className="text-[12px] font-medium tracking-[0.08em] text-sky uppercase">{c.kinds[s.kind]}</p>
              <h3 className="mt-2 text-[28px] font-semibold tracking-[-0.025em]">{s.name[locale]}</h3>
              <p className="mt-2 max-w-[48ch] text-[16px] leading-relaxed text-white/70">{s.pitch[locale]}</p>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-[14.5px]">
                <div>
                  <dt className="text-white/70">{c.network}</dt>
                  <dd className="mt-0.5 font-medium">{s.network[locale]}</dd>
                </div>
                <div>
                  <dt className="text-white/70">{c.where}</dt>
                  <dd className="mt-0.5 font-medium">{s.where[locale]}</dd>
                </div>
                {s.facts.map((f) => (
                  <div key={f.label.pt}>
                    <dt className="text-white/70">{f.label[locale]}</dt>
                    <dd className="mt-0.5 font-medium">{keepTogether(f.value[locale])}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 border-t border-white/10 pt-4 text-[14px] text-white/70">
                {c.loss}{' '}
                <a href={`tel:${s.lossLine.replace(/[^\d+]/g, '')}`} className="font-medium text-white tabular">
                  {s.lossLine}
                </a>
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ConceptAction action={c.request} href={s.source} variant="light">
                  {c.request}
                </ConceptAction>
                <a
                  href={s.source}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="press inline-flex min-h-12 items-center rounded-full px-5 text-[15px] text-white/85 ring-1 ring-white/25 ring-inset hover:text-white"
                >
                  {c.details} ↗
                </a>
              </div>
            </div>
          </div>

          {/* Filters and list */}
          <div>
            <fieldset className="inline-flex flex-wrap rounded-full bg-white/[0.07] p-1 ring-1 ring-white/10 ring-inset">
              <legend className="sr-only">{c.title}</legend>
              {FILTERS.map((f) => (
                <label
                  key={f}
                  className={`press cursor-pointer rounded-full px-4 py-2 text-[14px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-sky ${
                    vm.filter === f ? 'bg-white text-abyss' : 'text-white/75 hover:text-white'
                  }`}
                >
                  <input type="radio" name="card-filter" value={f} checked={vm.filter === f} onChange={() => changeFilter(f)} className="sr-only" />
                  {c.filters[f]}
                </label>
              ))}
            </fieldset>
            <p className="mt-4 text-[13.5px] text-white/70">{c.pickHint}</p>
            <ul ref={listRef} className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-3">
              {vm.visible.map((card) => {
                const on = card.id === s.id
                const comparing = vm.compareIds.includes(card.id)
                return (
                  <li key={card.id} data-card data-flip-id={card.id}>
                    <div
                      className={`group flex items-center gap-4 rounded-[22px] p-3 pr-4 ring-1 ring-inset transition-[background-color,box-shadow] duration-200 ${
                        on ? 'bg-white text-abyss ring-white' : 'bg-white/[0.04] ring-white/10 hover:bg-white/[0.08]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => vm.select(card.id)}
                        aria-pressed={on}
                        aria-label={`${card.name[locale]}, ${c.kinds[card.kind]}, ${card.network[locale]}, ${card.where[locale]}`}
                        className="flex min-w-0 flex-1 cursor-pointer items-center gap-4 text-left"
                      >
                        <CardThumb card={card} holder={copy.common.cardHolder} className="w-[76px] transition-transform duration-300 ease-[var(--ease-out)] group-hover:-rotate-3" />
                        <span className="min-w-0">
                          <span className="block text-[16px] font-medium">{card.name[locale]}</span>
                          <span className={`block truncate text-[13.5px] ${on ? 'text-slate' : 'text-white/70'}`}>
                            {c.kinds[card.kind]} · {card.network[locale]} · {card.where[locale]}
                          </span>
                        </span>
                      </button>
                      <label className={`flex shrink-0 cursor-pointer items-center gap-2 p-1 text-[13px] ${on ? 'text-navy' : 'text-white/80'}`}>
                        <input type="checkbox" checked={comparing} onChange={() => vm.toggleCompare(card.id)} aria-label={`${c.compare}: ${card.name[locale]}`} className="size-4 accent-[#00A1E0]" />
                        <span className="hidden sm:inline" aria-hidden="true">
                          {c.compare}
                        </span>
                      </label>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <CardComparator cards={vm.compared} onClear={vm.clearCompare} onRemove={vm.toggleCompare} />
        <ConceptNote href={OFFICIAL.cards} tone="dark" />
      </Container>
    </section>
  )
}
