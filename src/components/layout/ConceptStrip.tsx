import { useEffect, useRef } from 'react'
import { useLocale } from '../../hooks/useLocale'

/** Fixed disclaimer on every page. Its height feeds --strip-h so the header sits below it. */
export function ConceptStrip() {
  const { copy } = useLocale()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      document.documentElement.style.setProperty('--strip-h', `${Math.ceil(entry.borderBoxSize[0].blockSize)}px`)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      role="note"
      className="concept-strip fixed inset-x-0 top-0 z-50 flex items-center justify-center gap-2 bg-amber px-4 py-[7px] text-center text-[12px] leading-[1.35] font-medium text-abyss"
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-abyss" />
      <span>{copy.common.strip}</span>
    </div>
  )
}
