import type { Card } from '../types/card.interface'

/** ISO/IEC 7810 ID-1 ratio. */
export const CARD_RATIO = 85.6 / 53.98
export const TEX_W = 1024
export const TEX_H = Math.round(TEX_W / CARD_RATIO)

const FONT = '"Rubik Variable", Rubik, system-ui, sans-serif'

export async function ensureCardFont(): Promise<void> {
  try {
    await Promise.all([document.fonts.load(`600 64px ${FONT}`), document.fonts.load(`400 32px ${FONT}`), document.fonts.load(`500 32px ${FONT}`)])
  } catch {
    /* fall back to system font */
  }
}

function hexA(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}

/** Deterministic noise so every repaint of a card is identical. */
function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

function faceGradient(ctx: CanvasRenderingContext2D, stops: string[], angle: number) {
  const a = (angle * Math.PI) / 180
  const cx = TEX_W / 2
  const cy = TEX_H / 2
  const r = Math.hypot(TEX_W, TEX_H) / 2
  const g = ctx.createLinearGradient(cx - Math.cos(a) * r, cy - Math.sin(a) * r, cx + Math.cos(a) * r, cy + Math.sin(a) * r)
  stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c))
  return g
}

function pattern(ctx: CanvasRenderingContext2D, card: Card) {
  const { ink, detail, accent, pattern: kind, stops } = card.look
  const W = TEX_W
  const H = TEX_H
  const rand = rng(kind.length * 977 + 13)
  ctx.save()
  switch (kind) {
    case 'rosettes': {
      // Rings of fine dots, gathered towards the right edge.
      const centres = [
        [W * 0.86, H * 0.78, 150],
        [W * 0.98, H * 0.3, 110],
        [W * 0.66, H * 1.02, 120],
      ] as const
      for (const [cx, cy, R] of centres) {
        for (let ring = 1; ring <= 9; ring++) {
          const rr = (R * ring) / 9
          const n = Math.round(ring * 9)
          for (let i = 0; i < n; i++) {
            const t = (i / n) * Math.PI * 2 + ring * 0.21
            ctx.fillStyle = hexA(ring % 3 === 0 ? detail : ink, 0.3 + (ring % 3 === 0 ? 0.12 : 0))
            ctx.beginPath()
            ctx.arc(cx + Math.cos(t) * rr, cy + Math.sin(t) * rr, 2.1, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      break
    }
    case 'mesh': {
      // A fine network of nodes and threads drifting across the face.
      const pts = Array.from({ length: 70 }, () => [W * (0.35 + rand() * 0.75), H * rand()])
      ctx.lineWidth = 1.2
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1])
          if (d < 120) {
            ctx.strokeStyle = hexA(ink, 0.16 * (1 - d / 120))
            ctx.beginPath()
            ctx.moveTo(pts[i][0], pts[i][1])
            ctx.lineTo(pts[j][0], pts[j][1])
            ctx.stroke()
          }
        }
        ctx.fillStyle = hexA(ink, 0.28)
        ctx.beginPath()
        ctx.arc(pts[i][0], pts[i][1], 2.2, 0, Math.PI * 2)
        ctx.fill()
      }
      const glow = ctx.createRadialGradient(W * 0.15, H * 0.05, 0, W * 0.15, H * 0.05, W * 0.6)
      glow.addColorStop(0, hexA(detail, 0.5))
      glow.addColorStop(1, hexA(detail, 0))
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, W, H)
      break
    }
    case 'lattice': {
      // Interlaced gold geometry over matte black.
      const s = 88
      ctx.lineWidth = 2
      for (let y = -s; y < H + s; y += s) {
        for (let x = -s; x < W + s; x += s) {
          const ox = (Math.floor(y / s) % 2) * (s / 2)
          ctx.strokeStyle = hexA(ink, 0.34)
          ctx.beginPath()
          ctx.arc(x + ox, y, s * 0.36, 0, Math.PI * 2)
          ctx.stroke()
          ctx.strokeStyle = hexA(detail, 0.7)
          ctx.beginPath()
          ctx.moveTo(x + ox, y - s * 0.5)
          ctx.lineTo(x + ox + s * 0.5, y)
          ctx.lineTo(x + ox, y + s * 0.5)
          ctx.lineTo(x + ox - s * 0.5, y)
          ctx.closePath()
          ctx.stroke()
        }
      }
      break
    }
    case 'painted': {
      // Broad brushstrokes in the card's earth tones, with a seam of green.
      const palette = [...stops, detail, accent]
      for (let i = 0; i < 46; i++) {
        const c = palette[Math.floor(rand() * palette.length)]
        ctx.strokeStyle = hexA(c, 0.35 + rand() * 0.35)
        ctx.lineWidth = 16 + rand() * 46
        ctx.lineCap = 'round'
        const y = H * (0.15 + rand() * 0.9)
        ctx.beginPath()
        ctx.moveTo(-40, y)
        ctx.bezierCurveTo(W * 0.3, y - 60 + rand() * 120, W * 0.6, y - 80 + rand() * 160, W + 40, y - 40 + rand() * 80)
        ctx.stroke()
      }
      ctx.fillStyle = 'rgba(0,0,0,0.28)'
      ctx.fillRect(0, 0, W, H * 0.42)
      break
    }
    case 'halftone': {
      // Big discs made of dots, fading into the dark side.
      const discs = [
        [W * 0.78, H * 0.42, 230],
        [W * 0.5, H * 0.2, 120],
        [W * 1.0, H * 0.95, 160],
      ] as const
      for (const [cx, cy, R] of discs) {
        for (let y = cy - R; y < cy + R; y += 17) {
          for (let x = cx - R; x < cx + R; x += 17) {
            const d = Math.hypot(x - cx, y - cy) / R
            if (d > 1) continue
            ctx.fillStyle = hexA(detail, 0.1 + (1 - d) * 0.12)
            ctx.beginPath()
            ctx.arc(x, y, 1.4 + (1 - d) * 4.4, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      break
    }
    case 'clouds': {
      for (let i = 0; i < 18; i++) {
        const x = rand() * W
        const y = H * (0.2 + rand() * 0.8)
        const r = 80 + rand() * 160
        const g = ctx.createRadialGradient(x, y, 0, x, y, r)
        g.addColorStop(0, 'rgba(255,255,255,0.7)')
        g.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.fillStyle = g
        ctx.fillRect(x - r, y - r, r * 2, r * 2)
      }
      ctx.strokeStyle = hexA(detail, 0.5)
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(W * 0.36, H * 0.4)
      ctx.quadraticCurveTo(W * 0.66, H * 0.26, W * 0.98, H * 0.22)
      ctx.stroke()
      ctx.strokeStyle = hexA(ink, 0.08)
      ctx.lineWidth = 3
      ctx.strokeRect(5, 5, W - 10, H - 10)
      break
    }
    case 'arrows': {
      ctx.lineWidth = 34
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'
      // Kept between the name line and the number line, clear of all printing.
      const arrows = [
        [W * 0.7, H * 0.36, 0.85, 0.42],
        [W * 0.92, H * 0.56, 0.55, 0.3],
      ] as const
      for (const [x, y, k, a] of arrows) {
        ctx.strokeStyle = hexA(detail, a)
        ctx.beginPath()
        ctx.moveTo(x - 160 * k, y + 120 * k)
        ctx.lineTo(x + 60 * k, y - 20 * k)
        ctx.moveTo(x - 50 * k, y - 40 * k)
        ctx.lineTo(x + 60 * k, y - 20 * k)
        ctx.lineTo(x + 40 * k, y + 90 * k)
        ctx.stroke()
      }
      break
    }
  }
  ctx.restore()
}

function chip(ctx: CanvasRenderingContext2D, x: number, y: number) {
  const w = 122
  const h = 92
  const g = ctx.createLinearGradient(x, y, x + w, y + h)
  g.addColorStop(0, '#F5E1A8')
  g.addColorStop(0.45, '#CFAE5E')
  g.addColorStop(0.55, '#E7CB80')
  g.addColorStop(1, '#B8913F')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, 16)
  ctx.fill()
  ctx.strokeStyle = 'rgba(92,64,12,0.55)'
  ctx.lineWidth = 2.2
  ctx.beginPath()
  ctx.roundRect(x + w * 0.34, y + h * 0.2, w * 0.32, h * 0.6, 10)
  ;[1 / 3, 2 / 3].forEach((f) => {
    ctx.moveTo(x, y + h * f)
    ctx.lineTo(x + w * 0.34, y + h * f)
    ctx.moveTo(x + w * 0.66, y + h * f)
    ctx.lineTo(x + w, y + h * f)
  })
  ctx.moveTo(x + w / 2, y)
  ctx.lineTo(x + w / 2, y + h * 0.2)
  ctx.moveTo(x + w / 2, y + h * 0.8)
  ctx.lineTo(x + w / 2, y + h)
  ctx.stroke()
}

function contactless(ctx: CanvasRenderingContext2D, x: number, y: number, ink: string) {
  ctx.save()
  ctx.strokeStyle = hexA(ink, 0.9)
  ctx.lineWidth = 6
  ctx.lineCap = 'round'
  for (let i = 0; i < 4; i++) {
    ctx.beginPath()
    ctx.arc(x, y, 12 + i * 13, -Math.PI / 4, Math.PI / 4)
    ctx.stroke()
  }
  ctx.restore()
}

export function paintFront(ctx: CanvasRenderingContext2D, card: Card, conceptLabel: string): void {
  const W = TEX_W
  const H = TEX_H
  const { stops, angle, ink } = card.look
  ctx.clearRect(0, 0, W, H)
  ctx.fillStyle = faceGradient(ctx, stops, angle)
  ctx.fillRect(0, 0, W, H)
  pattern(ctx, card)

  // A soft light sweep, as printed cards have.
  const sweep = ctx.createLinearGradient(0, 0, W, H)
  sweep.addColorStop(0, 'rgba(255,255,255,0.14)')
  sweep.addColorStop(0.45, 'rgba(255,255,255,0)')
  ctx.fillStyle = sweep
  ctx.fillRect(0, 0, W, H)

  // Name in the project typeface (not the official logo).
  ctx.fillStyle = ink
  ctx.font = `600 92px ${FONT}`
  ctx.textBaseline = 'alphabetic'
  ctx.fillText('BAI', 70, 150)
  const bw = ctx.measureText('BAI').width
  ctx.fillStyle = '#00A1E0'
  ctx.beginPath()
  ctx.arc(70 + bw + 18, 136, 11, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = hexA(ink, 0.9)
  ctx.font = `500 28px ${FONT}`
  ctx.textAlign = 'right'
  ctx.fillText(card.name.pt.replace('Débito ', '').replace('Crédito ', '').toUpperCase(), W - 70, 132)
  ctx.textAlign = 'left'

  chip(ctx, 76, H * 0.37)
  contactless(ctx, 252, H * 0.37 + 46, ink)

  ctx.fillStyle = ink
  ctx.font = `500 50px ${FONT}`
  ctx.fillText('••••  ••••  ••••  2026', 76, H * 0.74)
  ctx.fillStyle = hexA(ink, 0.7)
  ctx.font = `400 20px ${FONT}`
  ctx.fillText('VÁLIDO ATÉ  12/30', 76, H * 0.74 + 40)

  ctx.fillStyle = hexA(ink, 0.85)
  ctx.font = `500 26px ${FONT}`
  ctx.fillText(conceptLabel.toUpperCase(), 76, H - 58)

  ctx.textAlign = 'right'
  ctx.fillStyle = ink
  ctx.font = `italic 700 54px ${FONT}`
  ctx.fillText(card.faceLabel, W - 70, H - 56)
  ctx.textAlign = 'left'
}

export function paintBack(ctx: CanvasRenderingContext2D, card: Card, backNote: string): void {
  const W = TEX_W
  const H = TEX_H
  const { stops, angle, ink } = card.look
  ctx.fillStyle = faceGradient(ctx, [...stops].reverse(), angle + 180)
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = '#121212'
  ctx.fillRect(0, 84, W, 118)
  const strip = ctx.createLinearGradient(0, 270, 0, 350)
  strip.addColorStop(0, '#F6F4EF')
  strip.addColorStop(1, '#E4E0D6')
  ctx.fillStyle = strip
  ctx.beginPath()
  ctx.roundRect(70, 262, W * 0.6, 84, 10)
  ctx.fill()
  ctx.fillStyle = 'rgba(0,14,35,0.55)'
  ctx.font = `italic 400 30px ${FONT}`
  ctx.fillText('Exemplo · Example', 92, 316)
  ctx.fillStyle = 'rgba(0,14,35,0.8)'
  ctx.font = `600 30px ${FONT}`
  ctx.fillText('000', W * 0.6 + 96, 316)
  ctx.fillStyle = hexA(ink, 0.9)
  ctx.font = `400 26px ${FONT}`
  const words = backNote.split(' ')
  let line = ''
  let y = H - 150
  for (const w of words) {
    const test = line ? `${line} ${w}` : w
    if (ctx.measureText(test).width > W - 140) {
      ctx.fillText(line, 70, y)
      line = w
      y += 36
    } else line = test
  }
  ctx.fillText(line, 70, y)
}

export function makeCardCanvas(): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = TEX_W
  c.height = TEX_H
  return c
}

/** CSS gradient for small swatches (lists, comparator, picker). */
export function swatch(card: Card): string {
  const { stops, angle } = card.look
  return `linear-gradient(${angle + 90}deg, ${stops.join(', ')})`
}
