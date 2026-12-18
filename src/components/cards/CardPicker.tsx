import type { Card } from '../../types/card.interface'
import type { CardId } from '../../types/card.type'
import { useLocale } from '../../hooks/useLocale'

/** Row of swatches. Choosing one turns the 3D card and recolours the page. */
export function CardPicker({ cards, selectedId, onSelect, tone = 'dark' }: { cards: Card[]; selectedId: CardId; onSelect: (id: CardId) => void; tone?: 'dark' | 'light' }) {
  const { locale } = useLocale()
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Cartões">
      {cards.map((c) => {
        const on = c.id === selectedId
        return (
          <li key={c.id}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => onSelect(c.id)}
              className={`press group flex cursor-pointer items-center gap-2.5 rounded-full py-1.5 pr-4 pl-1.5 text-[13.5px] ring-1 ring-inset transition-[background-color,box-shadow,color] ${
                tone === 'dark'
                  ? on
                    ? 'bg-white text-abyss ring-white'
                    : 'text-white/80 ring-white/20 hover:text-white hover:ring-white/50'
                  : on
                    ? 'bg-navy text-white ring-navy'
                    : 'text-navy ring-navy/20 hover:ring-navy/50'
              }`}
            >
              <span
                aria-hidden="true"
                className="h-6 w-9 rounded-[5px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)]"
                style={{ background: `linear-gradient(135deg, ${c.look.from}, ${c.look.to})` }}
              />
              {c.name[locale]}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
