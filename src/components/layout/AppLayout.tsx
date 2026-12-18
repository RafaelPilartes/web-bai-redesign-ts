import { Outlet } from 'react-router'
import { useLocale } from '../../hooks/useLocale'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { useScrollReset, useSmoothScroll } from '../../hooks/useSmoothScroll'
import { useTier } from '../../hooks/useTier'
import { Intro } from '../intro/Intro'
import { ConceptStrip } from './ConceptStrip'
import { Footer } from './Footer'
import { Header } from './Header'

export function AppLayout() {
  const { copy } = useLocale()
  const { tier } = useTier()
  const reduced = useReducedMotion()
  useSmoothScroll(tier === 'full' && !reduced)
  useScrollReset()

  return (
    <>
      <a
        href="#conteudo"
        className="fixed top-2 left-2 z-[70] -translate-y-24 rounded-full bg-white px-4 py-2 text-[14px] font-medium text-navy shadow-lg focus:translate-y-10"
      >
        {copy.common.skip}
      </a>
      <ConceptStrip />
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <Intro />
    </>
  )
}
