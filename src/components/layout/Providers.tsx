import { type ReactNode, useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router'
import { en } from '../../constants/copy/en'
import { pt } from '../../constants/copy/pt'
import { LocaleContext, TierContext, TintContext } from '../../hooks/contexts'
import { detectTier, saveTier } from '../../services/deviceTier'
import type { Locale } from '../../types/locale.type'
import type { DeviceTier } from '../../types/motion.type'
import { ConceptModalProvider } from './ConceptModalProvider'

const DEFAULT_TINT = '#000E23'

export function Providers({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const locale: Locale = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'pt'
  const copy = locale === 'en' ? en : pt

  const localeValue = useMemo(() => {
    const bare = locale === 'en' ? pathname.replace(/^\/en/, '') || '/' : pathname
    return {
      locale,
      copy,
      path: (to: string) => (locale === 'en' ? `/en${to === '/' ? '' : to}` : to),
      switchPath: locale === 'en' ? bare : `/en${bare === '/' ? '' : bare}`,
    }
  }, [locale, copy, pathname])

  useEffect(() => {
    document.documentElement.lang = copy.meta.lang
    document.title = copy.meta.title
  }, [copy])

  const [tier, setTierState] = useState<DeviceTier>(() => detectTier())
  const setTier = useCallback((next: DeviceTier) => {
    saveTier(next)
    setTierState(next)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.tier = tier
  }, [tier])
  const tierValue = useMemo(() => ({ tier, setTier }), [tier, setTier])

  // A tint belongs to the page that set it: a new page starts in the default night blue.
  const [tinted, setTinted] = useState({ path: pathname, color: DEFAULT_TINT })
  const tint = tinted.path === pathname ? tinted.color : DEFAULT_TINT
  const setTint = useCallback((color: string) => setTinted({ path: window.location.pathname, color }), [])
  useLayoutEffect(() => {
    document.documentElement.style.setProperty('--tint', tint)
  }, [tint])
  const tintValue = useMemo(() => ({ tint, setTint }), [tint, setTint])

  return (
    <LocaleContext.Provider value={localeValue}>
      <TierContext.Provider value={tierValue}>
        <TintContext.Provider value={tintValue}>
          <ConceptModalProvider>{children}</ConceptModalProvider>
        </TintContext.Provider>
      </TierContext.Provider>
    </LocaleContext.Provider>
  )
}
