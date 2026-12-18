import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { formatNumber } from '../../services/format'
import type { RatePoint } from '../../types/exchange.interface'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const FONT = { font: '400 12px "Rubik Variable", sans-serif' }

/** Line chart for EXAMPLE data only. Labelled axes; the line draws itself on scroll. */
export function RateChart({ points, label }: { points: RatePoint[]; label: string }) {
  const { locale } = useLocale()
  const ref = useRef<SVGSVGElement>(null)
  const W = 720
  const H = 280
  const L = 64 // room for y labels
  const R = 16
  const T = 16
  const B = 34 // room for x labels
  const values = points.map((p) => p.value)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const pad = (max - min) * 0.12 || 1
  const lo = min - pad
  const hi = max + pad
  const x = (i: number) => L + (i / (points.length - 1)) * (W - L - R)
  const y = (v: number) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B)
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(' ')
  const last = points[points.length - 1]
  const ticks = [lo + (hi - lo) * 0.15, (lo + hi) / 2, hi - (hi - lo) * 0.15]
  const xLabels = locale === 'pt' ? ['há 30 dias', 'há 15 dias', 'hoje'] : ['30 days ago', '15 days ago', 'today']

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const path = ref.current?.querySelector<SVGPathElement>('.rc-line')
      if (!path) return
      const len = path.getTotalLength()
      gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } })
      gsap.from(['.rc-area', '.rc-dot'], { opacity: 0, duration: 0.8, delay: 1.2, scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } })
    },
    { scope: ref },
  )

  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={label}>
      <defs>
        <linearGradient id="rc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#00A1E0" stopOpacity="0.22" />
          <stop offset="1" stopColor="#00A1E0" stopOpacity="0" />
        </linearGradient>
      </defs>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#DCE3EE" strokeDasharray="3 5" />
          <text x={L - 10} y={y(v) + 4} textAnchor="end" fill="#44526E" style={FONT} className="tabular">
            {formatNumber(v, locale)}
          </text>
        </g>
      ))}
      <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke="#C9D3E3" />
      {xLabels.map((t, i) => (
        <text key={t} x={L + (i / 2) * (W - L - R)} y={H - 10} textAnchor={i === 0 ? 'start' : i === 2 ? 'end' : 'middle'} fill="#44526E" style={FONT}>
          {t}
        </text>
      ))}
      <path className="rc-area" d={`${d} L${x(points.length - 1)} ${H - B} L${L} ${H - B} Z`} fill="url(#rc-fill)" />
      <path className="rc-line" d={d} fill="none" stroke="#00A1E0" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <g className="rc-dot">
        <circle cx={x(points.length - 1)} cy={y(last.value)} r="5.5" fill="#002D74" stroke="white" strokeWidth="2.5" />
      </g>
    </svg>
  )
}
