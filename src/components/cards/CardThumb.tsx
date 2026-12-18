import { useEffect, useState } from 'react'
import { ensureCardFont, makeCardCanvas, paintFront, swatch } from '../../scene/cardPainter'
import type { Card } from '../../types/card.interface'

const cache = new Map<string, Promise<string>>()

function thumbFor(card: Card, holder: string): Promise<string> {
  const key = `${card.id}:${holder}`
  let p = cache.get(key)
  if (!p) {
    p = ensureCardFont().then(() => {
      const c = makeCardCanvas()
      paintFront(c.getContext('2d')!, card, holder)
      return c.toDataURL('image/webp', 0.86)
    })
    cache.set(key, p)
  }
  return p
}

/** Small, crisp picture of the drawn card face. Falls back to its gradient while painting. */
export function CardThumb({ card, holder, className = '' }: { card: Card; holder: string; className?: string }) {
  const [src, setSrc] = useState<string | null>(null)
  useEffect(() => {
    let alive = true
    thumbFor(card, holder).then((s) => alive && setSrc(s))
    return () => {
      alive = false
    }
  }, [card, holder])
  return (
    <span
      aria-hidden="true"
      className={`block aspect-[85.6/53.98] shrink-0 overflow-hidden rounded-[7%/11%] bg-cover bg-center shadow-[0_1px_2px_rgb(0_0_0/0.25),inset_0_0_0_1px_rgb(255_255_255/0.14)] ${className}`}
      style={{ backgroundImage: src ? `url(${src})` : swatch(card) }}
    />
  )
}
