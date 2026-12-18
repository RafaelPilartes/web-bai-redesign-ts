import { useEffect, useRef, useState } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { CARD_RATIO, ensureCardFont, makeCardCanvas, paintBack, paintFront } from '../../scene/cardPainter'
import type { CardStageProps } from '../../types/scene.interface'

/**
 * Lite card: same artwork as the 3D one, drawn once to images and turned with CSS 3D.
 * Used on weak devices, without WebGL, and while the 3D scene loads.
 */
export function CssCard({ card, flipRef, interactive = true, fill = 0.7, onReady, className = '' }: CardStageProps) {
  const { copy } = useLocale()
  const reduced = useReducedMotion()
  const [faces, setFaces] = useState<{ front: string; back: string } | null>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const sheenRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let alive = true
    ensureCardFont().then(() => {
      if (!alive) return
      const a = makeCardCanvas()
      const b = makeCardCanvas()
      paintFront(a.getContext('2d')!, card, copy.common.cardHolder)
      paintBack(b.getContext('2d')!, card, copy.common.cardBack)
      setFaces({ front: a.toDataURL('image/webp', 0.9), back: b.toDataURL('image/webp', 0.9) })
      onReady?.()
    })
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card, copy])

  // One rAF loop: scroll flip plus pointer tilt and a sheen that follows the pointer.
  useEffect(() => {
    let raf = 0
    let px = 0
    let py = 0
    let cx = 0
    let cy = 0
    const onMove = (e: PointerEvent) => {
      px = (e.clientX / window.innerWidth) * 2 - 1
      py = (e.clientY / window.innerHeight) * 2 - 1
    }
    const live = interactive && !reduced
    if (live) window.addEventListener('pointermove', onMove, { passive: true })
    const loop = () => {
      cx += (px - cx) * 0.08
      cy += (py - cy) * 0.08
      const flip = (flipRef?.current ?? 0) * 180
      if (tiltRef.current) {
        tiltRef.current.style.transform = `rotateY(${flip + cx * 18}deg) rotateX(${-cy * 14}deg) rotateZ(4.5deg)`
      }
      if (sheenRef.current) {
        sheenRef.current.style.background = `radial-gradient(60% 80% at ${50 + cx * 40}% ${40 + cy * 40}%, rgb(255 255 255 / 0.32), transparent 60%)`
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [interactive, reduced, flipRef])

  return (
    <div className={`grid place-items-center [perspective:1400px] ${className}`} aria-hidden="true">
      <div style={{ width: `${fill * 100}%`, maxWidth: 560, aspectRatio: CARD_RATIO }} className="relative">
        <div ref={tiltRef} className="absolute inset-0 [transform-style:preserve-3d]">
          {faces && (
            <>
              <div
                className="absolute inset-0 overflow-hidden rounded-[5%/8%] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] [backface-visibility:hidden]"
                style={{ backgroundImage: `url(${faces.front})`, backgroundSize: 'cover' }}
              >
                <div ref={sheenRef} className="absolute inset-0 mix-blend-soft-light" />
              </div>
              <div
                className="absolute inset-0 overflow-hidden rounded-[5%/8%] [backface-visibility:hidden] [transform:rotateY(180deg)]"
                style={{ backgroundImage: `url(${faces.back})`, backgroundSize: 'cover' }}
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
