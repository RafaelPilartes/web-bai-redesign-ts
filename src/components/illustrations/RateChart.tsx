import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { formatNumber } from '../../services/format'
import type { RatePoint } from '../../types/exchange.interface'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** Line chart for EXAMPLE data only. The line draws itself when it scrolls into view. */
export function RateChart({ points, label }: { points: RatePoint[]; label: string }) {
  const { locale } = useLocale()
  const ref = useRef<SVGSVGElement>(null)
  const W = 720
  const H = 260
  const P = 24
  const values = points.map((p) => p.value)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const x = (i: number) => P + (i / (points.length - 1)) * (W - P * 2)
  const y = (v: number) => H - P - ((v - min) / (max - min || 1)) * (H - P * 2)
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(' ')
  const last = points[points.length - 1]

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const path = ref.current?.querySelector<SVGPathElement>('.rc-line')
      if (!path) return
      const len = path.getTotalLength()
      gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } })
      gsap.from('.rc-area', { opacity: 0, duration: 1, delay: 0.8, scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } })
    },
    { scope: ref },
  )

  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={label}>
      <defs>
        <linearGradient id="rc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#00A1E0" stopOpacity="0.25" />
          <stop offset="1" stopColor="#00A1E0" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 0.5, 1].map((f) => (
        <line key={f} x1={P} x2={W - P} y1={P + f * (H - P * 2)} y2={P + f * (H - P * 2)} stroke="#E3E9F2" strokeDasharray="3 6" />
      ))}
      <path className="rc-area" d={`${d} L${x(points.length - 1)} ${H - P} L${P} ${H - P} Z`} fill="url(#rc-fill)" />
      <path className="rc-line" d={d} fill="none" stroke="#00A1E0" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(points.length - 1)} cy={y(last.value)} r="5" fill="#002D74" stroke="white" strokeWidth="2" />
      <text x={P} y={P - 6} fill="#44526E" style={{ font: '400 12px "Rubik Variable", sans-serif' }}>
        {formatNumber(max, locale)}
      </text>
      <text x={P} y={H - 6} fill="#44526E" style={{ font: '400 12px "Rubik Variable", sans-serif' }}>
        {formatNumber(min, locale)}
      </text>
    </svg>
  )
}
