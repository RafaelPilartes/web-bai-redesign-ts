import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ROUTES } from '../../constants/routes'
import { OFFICIAL } from '../../constants/site'
import { useLocale } from '../../hooks/useLocale'
import { ConceptAction } from '../ui/Button'
import { Wordmark } from './Wordmark'

export function Header() {
  const { copy, path, switchPath } = useLocale()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    menuRef.current?.close()
  }, [pathname])

  const links = [
    { to: ROUTES.personal, label: copy.nav.personal },
    { to: ROUTES.business, label: copy.nav.business },
    { to: ROUTES.directo, label: copy.nav.directo },
    { to: ROUTES.transfers, label: copy.nav.transfers },
    { to: ROUTES.exchange, label: copy.nav.exchange },
    { to: ROUTES.security, label: copy.nav.security },
    { to: ROUTES.support, label: copy.nav.support },
  ]

  return (
    <header
      className={`site-header fixed inset-x-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        scrolled ? 'bg-abyss/80 shadow-[0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-xl' : 'bg-transparent'
      }`}
      style={{ top: 'var(--strip-h)' }}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-5 text-white sm:px-8 lg:px-12">
        <Link to={path(ROUTES.home)} viewTransition className="press -ml-1 rounded-md px-1 text-[26px]" aria-label={copy.nav.homeLabel}>
          <Wordmark />
        </Link>
        <nav aria-label={copy.nav.main} className="hidden flex-1 xl:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={path(l.to)}
                  viewTransition
                  className={({ isActive }) =>
                    `press block rounded-full px-3.5 py-2 text-[14.5px] transition-colors ${
                      isActive ? 'bg-white/12 text-white' : 'text-white/75 hover:text-white'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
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
            className="press grid size-10 cursor-pointer place-items-center rounded-full ring-1 ring-white/20 ring-inset xl:hidden"
            aria-label={copy.common.menu}
          >
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
              <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        aria-label={copy.common.menu}
        className="menu-sheet m-0 h-dvh max-h-none w-full max-w-none bg-abyss p-0 text-white"
      >
        {/* The dialog sits in the top layer, above the fixed strip: repeat the disclaimer here. */}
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
          <nav aria-label={copy.nav.main} className="mt-8 flex-1 overflow-y-auto">
            <ul className="menu-list flex flex-col">
              {[{ to: ROUTES.home, label: copy.nav.home }, ...links, { to: ROUTES.terms, label: copy.nav.terms }].map((l) => (
                <li key={l.to} className="border-b border-white/10">
                  <NavLink
                    to={path(l.to)}
                    viewTransition
                    end
                    className={({ isActive }) => `flex items-center justify-between py-4 text-[26px] tracking-[-0.02em] ${isActive ? 'text-sky' : ''}`}
                  >
                    {l.label}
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
