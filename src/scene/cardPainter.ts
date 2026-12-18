import type { Card } from '../types/card.interface'

/** ISO/IEC 7810 ID-1 ratio. */
export const CARD_RATIO = 85.6 / 53.98
export const TEX_W = 1024
export const TEX_H = Math.round(TEX_W / CARD_RATIO)

const FONT = '"Rubik Variable", Rubik, system-ui, sans-serif'

export async function ensureCardFont(): Promise<void> {
  try {
    await Promise.all([document.fonts.load(`600 64px ${FONT}`), document.fonts.load(`400 32px ${FONT}`)])
  } catch {
    /* fall back to system font */
  }
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

function hexA(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}

function pattern(ctx: CanvasRenderingContext2D, card: Card) {
  const { ink, pattern: kind } = card.look
  const W = TEX_W
  const H = TEX_H
  ctx.save()
  ctx.strokeStyle = hexA(ink, 0.16)
  ctx.fillStyle = hexA(ink, 0.12)
  ctx.lineWidth = 2
  switch (kind) {
    case 'rays': {
      for (let i = 0; i < 26; i++) {
        const a = -Math.PI * 0.1 + (i / 26) * Math.PI * 0.62
        ctx.beginPath()
        ctx.moveTo(W * 1.02, H * 1.05)
        ctx.lineTo(W * 1.02 - Math.cos(a) * W * 1.3, H * 1.05 - Math.sin(a) * W * 1.3)
        ctx.stroke()
      }
      break
    }
    case 'waves': {
      for (let i = 0; i < 18; i++) {
        ctx.beginPath()
        for (let x = 0; x <= W; x += 8) {
          const y = H * 0.18 + i * 30 + Math.sin(x / 120 + i * 0.5) * 26
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
      break
    }
    case 'weave': {
      ctx.strokeStyle = hexA(ink, 0.2)
      const s = 34
      for (let y = -s; y < H + s; y += s) {
        for (let x = -s; x < W + s; x += s) {
          const odd = ((x + y) / s) % 2 === 0
          ctx.beginPath()
          if (odd) {
            ctx.moveTo(x, y + s / 2)
            ctx.quadraticCurveTo(x + s / 2, y - s / 4, x + s, y + s / 2)
          } else {
            ctx.moveTo(x + s / 2, y)
            ctx.quadraticCurveTo(x + s * 1.25, y + s / 2, x + s / 2, y + s)
          }
          ctx.stroke()
        }
      }
      break
    }
    case 'dots': {
      for (let y = 20; y < H; y += 22) {
        for (let x = 20; x < W; x += 22) {
          const d = Math.hypot(x - W * 0.85, y - H * 0.25) / W
          const r = Math.max(0, 5.2 - d * 9)
          if (r > 0.4) {
            ctx.beginPath()
            ctx.arc(x, y, r, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      break
    }
    case 'arc': {
      for (let i = 0; i < 14; i++) {
        ctx.beginPath()
        ctx.arc(W * 0.92, H * 0.1, 120 + i * 34, 0, Math.PI * 2)
        ctx.stroke()
      }
      ctx.fillStyle = hexA(card.look.accent, 0.22)
      ctx.beginPath()
      ctx.arc(W * 0.92, H * 0.1, 120, 0, Math.PI * 2)
      ctx.fill()
      break
    }
    case 'stripes': {
      ctx.lineWidth = 16
      for (let i = -10; i < 30; i++) {
        ctx.beginPath()
        ctx.moveTo(i * 60, H)
        ctx.lineTo(i * 60 + H * 0.9, 0)
        ctx.stroke()
      }
      break
    }
    case 'grid': {
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, H)
        ctx.stroke()
      }
      for (let y = 0; y < H; y += 40) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(W, y)
        ctx.stroke()
      }
      ctx.fillStyle = hexA(card.look.accent, 0.35)
      ctx.fillRect(W * 0.62, H * 0.12, 160, 40)
      break
    }
  }
  ctx.restore()
}

function chip(ctx: CanvasRenderingContext2D, x: number, y: number) {
  const w = 118
  const h = 90
  const g = ctx.createLinearGradient(x, y, x + w, y + h)
  g.addColorStop(0, '#F3D99A')
  g.addColorStop(0.5, '#C9A24F')
  g.addColorStop(1, '#F0D38C')
  ctx.fillStyle = g
  roundRect(ctx, x, y, w, h, 16)
  ctx.fill()
  ctx.strokeStyle = 'rgba(90,60,10,0.45)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(x, y + h / 3)
  ctx.lineTo(x + w * 0.35, y + h / 3)
  ctx.moveTo(x, y + (2 * h) / 3)
  ctx.lineTo(x + w * 0.35, y + (2 * h) / 3)
  ctx.moveTo(x + w, y + h / 3)
  ctx.lineTo(x + w * 0.65, y + h / 3)
  ctx.moveTo(x + w, y + (2 * h) / 3)
  ctx.lineTo(x + w * 0.65, y + (2 * h) / 3)
  ctx.rect(x + w * 0.35, y + h * 0.22, w * 0.3, h * 0.56)
  ctx.stroke()
}

function contactless(ctx: CanvasRenderingContext2D, x: number, y: number, ink: string) {
  ctx.save()
  ctx.strokeStyle = hexA(ink, 0.85)
  ctx.lineWidth = 6
  ctx.lineCap = 'round'
  for (let i = 0; i < 4; i++) {
    ctx.beginPath()
    ctx.arc(x, y, 14 + i * 14, -Math.PI / 4, Math.PI / 4)
    ctx.stroke()
  }
  ctx.restore()
}

export function paintFront(ctx: CanvasRenderingContext2D, card: Card, conceptLabel: string): void {
  const W = TEX_W
  const H = TEX_H
  const { from, to, ink, accent } = card.look
  ctx.clearRect(0, 0, W, H)
  const g = ctx.createLinearGradient(0, 0, W, H)
  g.addColorStop(0, from)
  g.addColorStop(1, to)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, W, H)
  const glow = ctx.createRadialGradient(W * 0.2, H * 0.1, 10, W * 0.2, H * 0.1, W * 0.7)
  glow.addColorStop(0, hexA(accent, 0.28))
  glow.addColorStop(1, hexA(accent, 0))
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, W, H)
  pattern(ctx, card)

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

  ctx.fillStyle = hexA(ink, 0.85)
  ctx.font = `400 30px ${FONT}`
  ctx.textAlign = 'right'
  ctx.fillText(card.name.pt.replace('Débito ', '').replace('Crédito ', ''), W - 70, 136)
  ctx.textAlign = 'left'

  chip(ctx, 78, H * 0.38)
  contactless(ctx, 252, H * 0.38 + 45, ink)

  ctx.fillStyle = ink
  ctx.font = `500 50px ${FONT}`
  ctx.fillText('••••  ••••  ••••  2026', 78, H * 0.74)

  ctx.fillStyle = hexA(ink, 0.75)
  ctx.font = `500 24px ${FONT}`
  ctx.fillText(conceptLabel.toUpperCase(), 78, H - 62)

  ctx.textAlign = 'right'
  ctx.fillStyle = ink
  ctx.font = `italic 700 54px ${FONT}`
  ctx.fillText(card.faceLabel, W - 70, H - 58)
  ctx.textAlign = 'left'
}

export function paintBack(ctx: CanvasRenderingContext2D, card: Card, backNote: string): void {
  const W = TEX_W
  const H = TEX_H
  const { from, to, ink } = card.look
  const g = ctx.createLinearGradient(W, 0, 0, H)
  g.addColorStop(0, to)
  g.addColorStop(1, from)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = 'rgba(0,0,0,0.82)'
  ctx.fillRect(0, 84, W, 120)
  ctx.fillStyle = 'rgba(255,255,255,0.9)'
  roundRect(ctx, 70, 262, W * 0.6, 84, 10)
  ctx.fill()
  ctx.fillStyle = 'rgba(0,14,35,0.55)'
  ctx.font = `italic 400 30px ${FONT}`
  ctx.fillText('Exemplo · Example', 92, 316)
  ctx.fillStyle = hexA(ink, 0.85)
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
