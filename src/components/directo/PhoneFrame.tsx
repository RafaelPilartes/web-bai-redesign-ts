import { type ReactNode, useEffect, useRef, useState } from 'react'

const BASE_W = 300
const BASE_H = Math.round((BASE_W * 19) / 9)

/**
 * Generic phone drawn in CSS (not a specific device). The screen is always laid out at
 * 300 px wide and the whole phone is scaled to fit the box the caller gives it, so the
 * app screens never reflow on small sizes.
 */
export function PhoneFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      const byW = width / BASE_W
      const byH = height > 0 ? height / BASE_H : byW
      setScale(Math.min(byW, byH))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={box} className={`relative aspect-[9/19] ${className}`}>
      <div
        className="absolute top-0 left-1/2 origin-top rounded-[48px] bg-[#0b1220] p-[10px] shadow-[0_60px_120px_-40px_rgb(0_14_35/0.75),inset_0_0_0_1.5px_rgb(255_255_255/0.12)]"
        style={{ width: BASE_W, height: BASE_H, transform: `translateX(-50%) scale(${scale})` }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[38px] bg-paper">
          <div className="absolute top-2.5 left-1/2 z-20 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-[#0b1220]" aria-hidden="true" />
          {children}
        </div>
      </div>
    </div>
  )
}
