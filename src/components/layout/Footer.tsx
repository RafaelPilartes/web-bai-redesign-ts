import { Link } from 'react-router'
import { ROUTES } from '../../constants/routes'
import { AUTHOR, OFFICIAL, SUPPORT_LINE, SUPPORT_LINE_HREF } from '../../constants/site'
import { useLocale } from '../../hooks/useLocale'
import { useTier } from '../../hooks/useTier'
import { Container } from '../ui/Container'
import { Wordmark } from './Wordmark'

export function Footer() {
  const { copy, path } = useLocale()
  const { tier, setTier } = useTier()
  const lite = tier === 'lite'

  const bank = [
    { to: ROUTES.personal, label: copy.nav.personal },
    { to: ROUTES.business, label: copy.nav.business },
    { to: ROUTES.directo, label: copy.nav.directo },
    { to: ROUTES.transfers, label: copy.nav.transfers },
    { to: ROUTES.exchange, label: copy.nav.exchange },
  ]
  const help = [
    { to: ROUTES.support, label: copy.nav.support },
    { to: ROUTES.security, label: copy.nav.security },
    { to: ROUTES.terms, label: copy.nav.terms },
  ]

  return (
    <footer className="relative bg-abyss text-white">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Wordmark className="text-[44px]" />
            <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-haze">{copy.footer.line}</p>
            <a href={SUPPORT_LINE_HREF} className="press mt-6 inline-block text-[22px] font-medium tracking-[-0.01em] tabular">
              {SUPPORT_LINE}
            </a>
          </div>
          {[
            { title: copy.footer.groups.bank, items: bank },
            { title: copy.footer.groups.help, items: help },
          ].map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2 className="text-[13px] font-medium tracking-[0.08em] text-haze uppercase">{g.title}</h2>
              <ul className="mt-5 space-y-3">
                {g.items.map((i) => (
                  <li key={i.to}>
                    <Link to={path(i.to)} viewTransition className="link-draw text-[15px] text-white/85 hover:text-white">
                      {i.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className="text-[13px] font-medium tracking-[0.08em] text-haze uppercase">{copy.footer.groups.concept}</h2>
            <button
              type="button"
              role="switch"
              aria-checked={lite}
              onClick={() => setTier(lite ? 'full' : 'lite')}
              className="press mt-5 flex cursor-pointer items-center gap-3 rounded-full py-1 pr-2 text-left text-[15px] text-white/85 hover:text-white"
            >
              <span className={`relative h-6 w-10 rounded-full transition-colors duration-200 ${lite ? 'bg-sky' : 'bg-white/20'}`} aria-hidden="true">
                <span
                  className={`absolute top-1 left-1 size-4 rounded-full bg-white transition-transform duration-200 ease-[var(--ease-out)] ${lite ? 'translate-x-4' : ''}`}
                />
              </span>
              {copy.common.lite.label}
            </button>
            <p className="mt-5 text-[13px] leading-relaxed text-haze">{copy.footer.sources}</p>
            <p className="mt-3 text-[13px] leading-relaxed text-haze">{copy.footer.noLogo}</p>
            <a href={OFFICIAL.home} target="_blank" rel="noreferrer noopener" className="link-draw mt-3 inline-block text-[13px] text-sky">
              bancobai.ao ↗
            </a>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-[12px] text-haze sm:flex-row sm:justify-between">
          <p>{copy.common.strip}</p>
          <p>© 2026 {AUTHOR}</p>
        </div>
      </Container>
    </footer>
  )
}
