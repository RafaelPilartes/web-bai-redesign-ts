import { type ReactNode, useEffect, useRef, useState } from 'react'

/** Generic modern phone, 19.5:9. Drawn in CSS; not any brand's model. */
const BASE_W = 300
const BASE_H = 650
const RIM = 3.5
const BEZEL = 8
export const SCREEN_W = BASE_W - (RIM + BEZEL) * 2
export const SCREEN_H = BASE_H - (RIM + BEZEL) * 2

const BUTTON =
  'absolute w-[3.5px] bg-[linear-gradient(90deg,#3a3f48,#8b929e_45%,#4a505a)] shadow-[0_0_0_0.5px_rgb(0_0_0/0.35)]'

/**
 * The screen is laid out at a fixed size and the whole phone is scaled to fit the box the
 * caller gives it, so the interface never reflows and vector text stays sharp.
 */
export function PhoneFrame({
  children,
  className = '',
  caption,
  fit = 'width',
}: {
  children: ReactNode
  className?: string
  caption?: string
  /** 'width': the caller sets a width. 'height': the caller sets a height. */
  fit?: 'width' | 'height'
}) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setScale(Math.min(width / (BASE_W + 8), height > 0 ? height / BASE_H : Infinity))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <figure className={`relative m-0 ${className}`}>
      <div ref={box} className={`relative aspect-[308/650] ${fit === 'height' ? 'h-full' : 'w-full'}`}>
        <div className="absolute top-0 left-1/2 origin-top" style={{ width: BASE_W, height: BASE_H, transform: `translateX(-50%) scale(${scale})` }}>
          {/* Side buttons: action and volume on the left, power on the right. */}
          <span className={`${BUTTON} -left-[3px] top-[118px] h-[26px] rounded-l-[2px]`} />
          <span className={`${BUTTON} -left-[3px] top-[164px] h-[46px] rounded-l-[2px]`} />
          <span className={`${BUTTON} -left-[3px] top-[220px] h-[46px] rounded-l-[2px]`} />
          <span className={`${BUTTON} -right-[3px] top-[186px] h-[72px] rounded-r-[2px]`} />

          {/* Metal rim with a soft highlight, then the black bezel. */}
          <div
            className="absolute inset-0 rounded-[52px] shadow-[0_1px_1px_rgb(0_0_0/0.2),0_20px_34px_-12px_rgb(0_14_35/0.42),0_56px_100px_-36px_rgb(0_14_35/0.6)]"
            style={{
              padding: RIM,
              background: 'linear-gradient(140deg,#9aa1ac 0%,#4b515b 18%,#2a2e35 45%,#5a606b 72%,#a7aeb8 100%)',
            }}
          >
            <div className="h-full w-full rounded-[48.5px] bg-[#07090d] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]" style={{ padding: BEZEL }}>
              <div className="relative h-full w-full overflow-hidden rounded-[41px] bg-paper" style={{ width: SCREEN_W, height: SCREEN_H }}>
                {children}
                {/* Camera island */}
                <div className="absolute top-[11px] left-1/2 z-30 flex h-[27px] w-[92px] -translate-x-1/2 items-center justify-end rounded-full bg-[#050608] pr-[9px]">
                  <span className="size-[9px] rounded-full bg-[radial-gradient(circle_at_35%_35%,#3b4a6b,#0c1220_60%)] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]" />
                </div>
                {/* Home indicator */}
                <div className="absolute bottom-[7px] left-1/2 z-30 h-[4.5px] w-[108px] -translate-x-1/2 rounded-full bg-abyss/85" />
                {/* Glass: a faint diagonal reflection */}
                <div
                  className="pointer-events-none absolute inset-0 z-40 rounded-[41px]"
                  style={{ background: 'linear-gradient(118deg, rgb(255 255 255 / 0.13) 0%, rgb(255 255 255 / 0.04) 22%, transparent 38%)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {caption && <figcaption className="mt-3 text-center text-[12px] text-current opacity-70">{caption}</figcaption>}
    </figure>
  )
}
