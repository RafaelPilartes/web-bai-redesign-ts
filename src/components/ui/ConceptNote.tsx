import { CONSULTED_ON } from '../../constants/site'
import { useLocale } from '../../hooks/useLocale'
import { formatDate } from '../../services/format'

/** The discreet note that closes every content section, linking to the official page. */
export function ConceptNote({ href, tone = 'light' }: { href: string; tone?: 'light' | 'dark' }) {
  const { copy, locale } = useLocale()
  const color = tone === 'dark' ? 'text-haze/80' : 'text-slate/80'
  return (
    <p className={`mt-8 text-[12px] sm:mt-10 leading-5 tracking-[0.01em] ${color}`}>
      [{copy.common.note} {formatDate(CONSULTED_ON, locale)} ·{' '}
      <a href={href} target="_blank" rel="noreferrer noopener" className="link-draw underline-offset-2">
        {copy.common.noteLink}
      </a>
      ]
    </p>
  )
}
