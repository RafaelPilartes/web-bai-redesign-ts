import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { CARDS } from '../../constants/cards'
import { ROUTES } from '../../constants/routes'
import { OFFICIAL } from '../../constants/site'
import { useLocale } from '../../hooks/useLocale'
import { CardThumb } from '../cards/CardThumb'
import { ConceptAction } from '../ui/Button'
import { Wordmark } from './Wordmark'

type PreviewKey = 'personal' | 'business'
interface NavItem {
  to: string
  label: string
  preview?: PreviewKey
}

const MORE_W = 96

/**
 * Priority+ navigation: the main links stay in the bar while they fit; the ones that do not
 * fit move into "Mais", right to left. Below 768 px the full menu sheet takes over.
 */
export function Header() {
  const { copy, path, switchPath, locale } = useLocale()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [visibleCount, setVisibleCount] = useState(5)
  const [open, setOpen] = useState<PreviewKey | 'more' | null>(null)
  const menuRef = useRef<HTMLDialogElement>(null)
  const navRef = useRef<HTMLDivElement>(null)
  const measureRef = useRef<HTMLUListElement>(null)
  const closeTimer = useRef(0)

  const primary: NavItem[] = [
    { to: ROUTES.personal, label: copy.nav.personal, preview: 'personal' },
    { to: ROUTES.business, label: copy.nav.business, preview: 'business' },
    { to: ROUTES.directo, label: copy.nav.directo },
    { to: ROUTES.exchange, label: copy.nav.exchange },
    { to: ROUTES.support, label: copy.nav.support },
  ]
  const secondary: NavItem[] = [
    { to: ROUTES.transfers, label: copy.nav.transfers },
    { to: ROUTES.security, label: copy.nav.security },
    { to: ROUTES.terms, label: copy.nav.terms },
  ]
  const shown = primary.slice(0, visibleCount)
  const overflow = [...primary.slice(visibleCount), ...secondary]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    menuRef.current?.close()
    setOpen(null)
  }, [pathname])

  // Fit as many primary links as the bar allows, measured from an invisible copy of the row.
  const fit = useCallback(() => {
    const nav = navRef.current
    const row = measureRef.current
    if (!nav || !row) return
    const available = nav.clientWidth - MORE_W
    const widths = [...row.children].map((li) => (li as HTMLElement).offsetWidth)
    let used = 0
    let count = 0
    for (const w of widths) {
      if (used + w > available) break
      used += w
      count++
    }
    setVisibleCount(count)
  }, [])

  useLayoutEffect(() => {
    fit()
    const ro = new ResizeObserver(fit)
    if (navRef.current) ro.observe(navRef.current)
    document.fonts?.ready.then(fit)
    return () => ro.disconnect()
  }, [fit, locale])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    const onDown = (e: PointerEvent) => !navRef.current?.contains(e.target as Node) && setOpen(null)
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  // Hover intent: open at once, close after a short grace so the pointer can reach the panel.
  const hoverOpen = (key: PreviewKey | 'more') => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    window.clearTimeout(closeTimer.current)
    setOpen(key)
  }
  const hoverClose = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpen(null), 160)
  }

  const linkClass = (isActive: boolean) =>
    `nav-link press relative flex h-10 items-center gap-1 rounded-full px-3.5 text-[14.5px] whitespace-nowrap transition-colors ${
      isActive ? 'text-white' : 'text-white/72 hover:text-white'
    }`

  return (
    <header
      className={`site-header fixed inset-x-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? 'bg-abyss/85 shadow-[0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-xl' : 'bg-transparent'
      }`}
      style={{ top: 'var(--strip-h)' }}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-5 text-white sm:px-8 lg:gap-6 lg:px-12">
        <Link to={path(ROUTES.home)} viewTransition className="press -ml-1 shrink-0 rounded-md px-1 text-[26px]" aria-label={copy.nav.homeLabel}>
          <Wordmark />
        </Link>

        <div ref={navRef} className="relative hidden min-w-0 flex-1 md:block" onMouseLeave={hoverClose}>
          <ul ref={measureRef} aria-hidden="true" className="pointer-events-none invisible absolute flex">
            {primary.map((item) => (
              <li key={item.to}>
                <span className={linkClass(false)}>
                  {item.label}
                  {item.preview && <span className="w-5" />}
                </span>
              </li>
            ))}
          </ul>

          <nav aria-label={copy.nav.main}>
            <ul className="flex items-center">
              {shown.map((item) => (
                <li key={item.to} onMouseEnter={() => (item.preview ? hoverOpen(item.preview) : hoverClose())}>
                  <span className="flex items-center">
                    <NavLink to={path(item.to)} viewTransition className={({ isActive }) => linkClass(isActive)}>
                      {({ isActive }) => (
                        <>
                          {item.label}
                          <span aria-hidden="true" className={`nav-underline ${isActive ? 'is-active' : ''}`} />
                        </>
                      )}
                    </NavLink>
                    {item.preview && (
                      <button
                        type="button"
                        aria-expanded={open === item.preview}
                        aria-controls={`menu-${item.preview}`}
                        aria-label={`${item.label}: ${copy.nav.more}`}
                        onClick={() => setOpen(open === item.preview ? null : item.preview!)}
                        className="press -ml-2 grid size-7 cursor-pointer place-items-center rounded-full text-white/60 hover:text-white"
                      >
                        <Chevron open={open === item.preview} />
                      </button>
                    )}
                  </span>
                </li>
              ))}
              {overflow.length > 0 && (
                <li className="relative" onMouseEnter={() => hoverOpen('more')}>
                  <button
                    type="button"
                    aria-expanded={open === 'more'}
                    aria-controls="menu-more"
                    onClick={() => setOpen(open === 'more' ? null : 'more')}
                    className={`${linkClass(overflow.some((i) => pathname.endsWith(i.to)))} cursor-pointer`}
                  >
                    {copy.nav.more}
                    <Chevron open={open === 'more'} />
                  </button>
                  <div
                    id="menu-more"
                    data-open={open === 'more'}
                    className="nav-panel absolute top-full left-0 mt-2 w-60 rounded-[20px] bg-white p-2 text-abyss shadow-[0_24px_60px_-20px_rgb(0_14_35/0.55)]"
                  >
                    <ul>
                      {overflow.map((item) => (
                        <li key={item.to}>
                          <NavLink
                            to={path(item.to)}
                            viewTransition
                            className={({ isActive }) =>
                              `flex items-center justify-between rounded-[14px] px-4 py-3 text-[15px] transition-colors hover:bg-paper ${isActive ? 'font-medium text-sky-ink' : ''}`
                            }
                          >
                            {item.label}
                            <span aria-hidden="true" className="text-slate/60">
                              →
                            </span>
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              )}
            </ul>
          </nav>

          <div
            id="menu-personal"
            data-open={open === 'personal'}
            onMouseEnter={() => hoverOpen('personal')}
            className="nav-panel absolute top-full left-0 mt-2 grid w-[min(760px,calc(100vw-48px))] grid-cols-[1.25fr_1fr] gap-2 rounded-[24px] bg-white p-2 text-abyss shadow-[0_24px_60px_-20px_rgb(0_14_35/0.55)]"
          >
            <ul className="p-2">
              {copy.nav.previews.personal.map((p) => (
                <li key={p.hash}>
                  <Link to={`${path(ROUTES.personal)}#${p.hash}`} viewTransition className="block rounded-[16px] px-4 py-3 transition-colors hover:bg-paper">
                    <span className="block text-[15.5px] font-medium">{p.label}</span>
                    <span className="block text-[13px] text-slate">{p.hint}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to={`${path(ROUTES.personal)}#cartoes`}
              viewTransition
              className="group relative flex flex-col justify-end overflow-hidden rounded-[18px] bg-[radial-gradient(120%_90%_at_70%_20%,#0B3F94,#001A48_60%,#000E23)] p-5 text-white"
            >
              <span className="pointer-events-none absolute top-6 right-5 left-5 h-[150px]" aria-hidden="true">
                {[CARDS[0], CARDS[2], CARDS[4]].map((c, i) => (
                  <span
                    key={c.id}
                    className="absolute top-0 left-1/2 w-[150px]"
                    style={{ transform: `translateX(-50%) translateX(${(i - 1) * 46}px) translateY(${Math.abs(i - 1) * 12}px) rotate(${(i - 1) * 9}deg)` }}
                  >
                    <CardThumb card={c} holder={copy.common.cardHolder} className="w-full shadow-[0_14px_30px_-12px_rgb(0_0_0/0.7)]" />
                  </span>
                ))}
              </span>
              <span className="relative mt-[170px] text-[14px] font-medium">{copy.nav.previews.personalCta} →</span>
            </Link>
          </div>
          <div
            id="menu-business"
            data-open={open === 'business'}
            onMouseEnter={() => hoverOpen('business')}
            className="nav-panel absolute top-full left-24 mt-2 grid w-[min(680px,calc(100vw-48px))] grid-cols-[1.2fr_1fr] gap-2 rounded-[24px] bg-white p-2 text-abyss shadow-[0_24px_60px_-20px_rgb(0_14_35/0.55)]"
          >
            <ul className="p-2">
              {copy.nav.previews.business.map((p) => (
                <li key={p.hash}>
                  <Link to={`${path(ROUTES.business)}#${p.hash}`} viewTransition className="block rounded-[16px] px-4 py-3 transition-colors hover:bg-paper">
                    <span className="block text-[15.5px] font-medium">{p.label}</span>
                    <span className="block text-[13px] text-slate">{p.hint}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={path(ROUTES.business)} viewTransition className="group relative flex min-h-[200px] flex-col justify-end overflow-hidden rounded-[18px] p-5 text-white">
              <img src="/photos/luanda-street-700.webp" alt="" className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-105" />
              <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgb(0_14_35/0.85))]" aria-hidden="true" />
              <span className="relative text-[14px] font-medium">{copy.nav.previews.businessCta} →</span>
            </Link>
          </div>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <Link
            to={switchPath}
            viewTransition
            lang={copy.common.languageShort === 'EN' ? 'en' : 'pt-AO'}
            aria-label={copy.common.language}
            className="press grid size-10 place-items-center rounded-full text-[13px] font-medium text-white/80 ring-1 ring-white/20 ring-inset hover:text-white hover:ring-white/50"
          >
            {copy.common.languageShort}
          </Link>
          <ConceptAction action={copy.nav.enter} href={OFFICIAL.directoLogin} variant="light" className="hidden min-h-10 px-5 sm:inline-flex">
            {copy.nav.enter}
          </ConceptAction>
          <button
            type="button"
            onClick={() => menuRef.current?.showModal()}
            className="press grid size-10 cursor-pointer place-items-center rounded-full ring-1 ring-white/20 ring-inset md:hidden"
            aria-label={copy.common.menu}
          >
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
              <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <dialog ref={menuRef} aria-label={copy.common.menu} className="menu-sheet m-0 h-dvh max-h-none w-full max-w-none bg-abyss p-0 text-white">
        <p className="bg-amber px-4 py-[7px] text-center text-[12px] leading-[1.35] font-medium text-abyss">{copy.common.strip}</p>
        <div className="flex h-[calc(100%-var(--strip-h))] flex-col px-6 pt-3 pb-10">
          <div className="flex h-14 items-center justify-between">
            <Wordmark className="text-[26px]" />
            <button
              type="button"
              onClick={() => menuRef.current?.close()}
              className="press grid size-10 cursor-pointer place-items-center rounded-full ring-1 ring-white/25 ring-inset"
              aria-label={copy.common.close}
            >
              <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <nav aria-label={copy.nav.main} className="mt-6 flex-1 overflow-y-auto">
            <ul className="flex flex-col">
              {[{ to: ROUTES.home, label: copy.nav.home }, ...primary, ...secondary].map((l) => (
                <li key={l.to} className="border-b border-white/10">
                  <NavLink
                    to={path(l.to)}
                    viewTransition
                    end
                    className={({ isActive }) => `flex items-center justify-between py-3.5 text-[24px] tracking-[-0.02em] ${isActive ? 'text-sky' : ''}`}
                  >
                    {({ isActive }) => (
                      <>
                        {l.label}
                        {isActive && <span className="size-2 rounded-full bg-sky" aria-hidden="true" />}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <ConceptAction action={copy.nav.enter} href={OFFICIAL.directoLogin} variant="primary" className="mt-6 w-full">
            {copy.nav.enter}
          </ConceptAction>
        </div>
      </dialog>
    </header>
  )
}

function Chevron({ open = false }: { open?: boolean }) {
  return (
    <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
      <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
