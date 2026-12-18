import { useEffect, useRef, useState } from 'react'
import { INTRO_STORAGE_KEY } from '../constants/motion'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { useTier } from '../hooks/useTier'
import { markIntroDone } from '../services/introGate'
import { loadCardScene } from '../services/scenePreload'
import { storage } from '../services/storage'

type Phase = 'loading' | 'leaving' | 'gone'

const MIN_MS = 1400
const MAX_MS = 7000

/**
 * Opening shown on the first visit only. Progress is real: it counts the font,
 * the 3D chunk (full tier) and the page's own load event.
 */
export function useIntroViewModel() {
  const { tier } = useTier()
  const reduced = useReducedMotion()
  const [show] = useState(() => !storage.get(INTRO_STORAGE_KEY) && !new URLSearchParams(window.location.search).has('nointro'))
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<Phase>(show ? 'loading' : 'gone')
  const started = useRef(0)

  useEffect(() => {
    if (!show) {
      markIntroDone()
      return
    }
    started.current = performance.now()
    const tasks: Promise<unknown>[] = [
      document.fonts.ready,
      new Promise<void>((res) => (document.readyState === 'complete' ? res() : window.addEventListener('load', () => res(), { once: true }))),
    ]
    if (tier === 'full') tasks.push(loadCardScene())
    let doneCount = 0
    let alive = true
    tasks.forEach((t) =>
      t
        .catch(() => undefined)
        .then(() => {
          doneCount += 1
          if (alive) setProgress(doneCount / tasks.length)
        }),
    )
    const finish = () => {
      if (!alive) return
      const wait = Math.max(0, MIN_MS - (performance.now() - started.current))
      window.setTimeout(() => alive && setPhase('leaving'), reduced ? 0 : wait)
    }
    const timeout = window.setTimeout(() => {
      setProgress(1)
      finish()
    }, MAX_MS)
    Promise.all(tasks.map((t) => t.catch(() => undefined))).then(() => {
      window.clearTimeout(timeout)
      finish()
    })
    return () => {
      alive = false
      window.clearTimeout(timeout)
    }
  }, [show, tier, reduced])

  const complete = () => {
    storage.set(INTRO_STORAGE_KEY, '1')
    setPhase('gone')
    markIntroDone()
  }

  return { phase, progress, skip: () => setPhase('leaving'), complete, reduced }
}
