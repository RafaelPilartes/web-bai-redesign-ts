import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { keepTogether } from '../../services/format'
import type { Card } from '../../types/card.interface'
import type { CardId } from '../../types/card.type'
import { CardThumb } from './CardThumb'

gsap.registerPlugin(useGSAP)

/** Side-by-side table of what BAI publishes for each card. Appears once two are picked. */
export function CardComparator({ cards, onClear, onRemove }: { cards: Card[]; onClear: () => void; onRemove: (id: CardId) => void }) {
  const { copy, locale } = useLocale()
  const c = copy.personal.cards
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (cards.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.cmp-col', { opacity: 0, y: 14, duration: 0.5, ease: 'expo.out', stagger: 0.05 })
    },
    { scope: ref, dependencies: [cards.map((k) => k.id).join()] },
  )

  if (cards.length < 2) return null

  const rows: { label: string; value: (card: Card) => string }[] = [
    { label: c.type, value: (k) => c.kinds[k.kind] },
    { label: c.network, value: (k) => k.network[locale] },
    { label: c.where, value: (k) => k.where[locale] },
    { label: c.loss, value: (k) => k.lossLine },
  ]

  return (
    <div ref={ref} className="mt-16 rounded-[28px] bg-white p-5 text-abyss sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-[22px] font-semibold tracking-[-0.02em]" aria-live="polite">
          {c.comparing} {cards.length}
        </h3>
        <button type="button" onClick={onClear} className="press cursor-pointer rounded-full px-4 py-2 text-[14px] text-navy ring-1 ring-navy/20 ring-inset hover:ring-navy/50">
          {c.clear}
        </button>
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-[14.5px]">
          <thead>
            <tr>
              <td className="w-[22%]">
                <span className="sr-only">{c.compare}</span>
              </td>
              {cards.map((k) => (
                <th key={k.id} scope="col" className="cmp-col px-3 pb-4 align-bottom font-normal">
                  <CardThumb card={k} holder={copy.common.cardHolder} className="mb-3 w-[84px]" />
                  <span className="block text-[16px] font-semibold">{k.name[locale]}</span>
                  <button type="button" onClick={() => onRemove(k.id)} className="mt-1 cursor-pointer text-[12.5px] text-slate underline-offset-2 hover:underline">
                    {c.remove}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-mist">
                <th scope="row" className="py-3.5 pr-3 font-normal text-slate">
                  {r.label}
                </th>
                {cards.map((k) => (
                  <td key={k.id} className="cmp-col px-3 py-3.5 font-medium">
                    {r.value(k)}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-mist align-top">
              <th scope="row" className="py-3.5 pr-3 font-normal text-slate">
                {c.highlights}
              </th>
              {cards.map((k) => (
                <td key={k.id} className="cmp-col px-3 py-3.5">
                  <ul className="space-y-2">
                    {k.facts.map((f) => (
                      <li key={f.label.pt}>
                        <span className="text-slate">{f.label[locale]}:</span> {keepTogether(f.value[locale])}
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
