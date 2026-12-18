import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect } from 'react'
import { useLocation } from 'react-router'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

/** Lenis smooth scroll, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export function useSmoothScroll(enabled: boolean): void {
  useEffect(() => {
    if (!enabled) return
    lenis = new Lenis({ duration: 1.05, easing: (t) => 1 - Math.pow(1 - t, 4) })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis?.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis?.destroy()
      lenis = null
    }
  }, [enabled])
}

/** Back to the top on every navigation, unless the URL has a hash. */
export function useScrollReset(): void {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -96 })
        else el.scrollIntoView()
        return
      }
    }
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [pathname, hash])
}

export function scrollToElement(el: HTMLElement): void {
  if (lenis) lenis.scrollTo(el, { offset: -96 })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
