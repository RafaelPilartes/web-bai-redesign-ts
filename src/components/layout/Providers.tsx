import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router'
import { en } from '../../constants/copy/en'
import { pt } from '../../constants/copy/pt'
import { LocaleContext, TierContext } from '../../hooks/contexts'
import { detectTier, saveTier } from '../../services/deviceTier'
import type { Locale } from '../../types/locale.type'
import type { DeviceTier } from '../../types/motion.type'
import { ConceptModalProvider } from './ConceptModalProvider'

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


  return (
    <LocaleContext.Provider value={localeValue}>
      <TierContext.Provider value={tierValue}>
        <ConceptModalProvider>{children}</ConceptModalProvider>
      </TierContext.Provider>
    </LocaleContext.Provider>
  )
}
