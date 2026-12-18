import { useLocale } from '../../hooks/useLocale'
import type { ProductGroup } from '../../types/product.interface'

/** A titled list of products, each with one plain line and a link to its official page. */
export function ProductGroupCard({ group, headingLevel: H = 'h2', className = '' }: { group: ProductGroup; headingLevel?: 'h2' | 'h3'; className?: string }) {
  const { locale } = useLocale()
  return (
    <div id={group.id} className={`scroll-mt-[calc(var(--strip-h)+var(--header-h)+16px)] rounded-[28px] bg-paper p-6 sm:p-8 ${className}`}>
      <H className="text-[22px] font-semibold tracking-[-0.02em] text-navy">{group.title[locale]}</H>
      <ul className="mt-4 divide-y divide-mist">
        {group.items.map((i) => (
          <li key={i.name.pt}>
            <a href={i.source} target="_blank" rel="noreferrer noopener" className="group flex items-start justify-between gap-4 py-3.5 text-[15.5px] text-abyss">
              <span>
                <span className="block font-medium">{i.name[locale]}</span>
                {i.note && <span className="mt-0.5 block text-[14px] leading-snug text-slate">{i.note[locale]}</span>}
              </span>
              <span className="mt-0.5 shrink-0 text-sky-ink transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
