import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { useReducedMotion } from '../../hooks/useMediaQuery'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/**
 * Our own illustration of a KWiK transfer: you → BAI Directo → KWiK (EMIS) → another bank
 * or a mobile wallet. A packet races along the route while a stopwatch ring closes.
 * Loops while visible; reduced motion shows the finished state.
 */
export function KwikFlow({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) {
  const { copy } = useLocale()
  const t = copy.transfers.illo
  const reduced = useReducedMotion()
  const root = useRef<SVGSVGElement>(null)
  const dark = tone === 'dark'
  const ink = dark ? '#ffffff' : '#000E23'
  const soft = dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,45,116,0.14)'
  const muted = dark ? '#A7B8D6' : '#44526E'

  useGSAP(
    () => {
      const svg = root.current
      if (!svg) return
      const route = svg.querySelector<SVGPathElement>('#kw-route')!
      const branchA = svg.querySelector<SVGPathElement>('#kw-a')!
      const branchB = svg.querySelector<SVGPathElement>('#kw-b')!
      const len = route.getTotalLength()
      const lenA = branchA.getTotalLength()
      const lenB = branchB.getTotalLength()
      gsap.set('.kw-trail', { strokeDasharray: len, strokeDashoffset: len })
      gsap.set('.kw-trail-a', { strokeDasharray: lenA, strokeDashoffset: lenA })
      gsap.set('.kw-trail-b', { strokeDasharray: lenB, strokeDashoffset: lenB })
      if (reduced) {
        gsap.set(['.kw-trail', '.kw-trail-a', '.kw-trail-b'], { strokeDashoffset: 0 })
        gsap.set('.kw-ring', { strokeDashoffset: 0 })
        gsap.set('.kw-done', { opacity: 1 })
        gsap.set('.kw-packet', { opacity: 0 })
        return
      }
      const packet = { p: 0 }
      const place = (path: SVGPathElement, l: number, p: number, el: string) => {
        const pt = path.getPointAtLength(l * p)
        gsap.set(el, { attr: { cx: pt.x, cy: pt.y } })
      }
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.9, paused: true })
      tl.set(['.kw-trail', '.kw-trail-a', '.kw-trail-b'], { strokeDashoffset: (_i, el: SVGPathElement) => el.getTotalLength() })
        .set('.kw-ring', { strokeDashoffset: 302 })
        .set('.kw-done', { opacity: 0, y: 6 })
        .set('.kw-sent', { opacity: 0 })
        .set('.kw-packet', { opacity: 1 })
        .to('.kw-tap', { scale: 0.86, duration: 0.12, yoyo: true, repeat: 1, transformOrigin: '50% 50%' })
        .to('.kw-sent', { opacity: 1, duration: 0.2 }, '<')
        .to(packet, {
          p: 1,
          duration: 0.9,
          ease: 'power3.in',
          onUpdate: () => place(route, len, packet.p, '.kw-packet'),
        })
        .to('.kw-trail', { strokeDashoffset: 0, duration: 0.9, ease: 'power3.in' }, '<')
        .to('.kw-ring', { strokeDashoffset: 0, duration: 1.25, ease: 'power2.out' }, '<')
        .to('.kw-hub', { scale: 1.12, duration: 0.14, yoyo: true, repeat: 1, svgOrigin: '360 150' }, '-=0.35')
        .to('.kw-trail-a', { strokeDashoffset: 0, duration: 0.35, ease: 'expo.out' }, '<')
        .to('.kw-trail-b', { strokeDashoffset: 0, duration: 0.35, ease: 'expo.out' }, '<0.05')
        .set('.kw-packet', { opacity: 0 }, '<')
        .to('.kw-done', { opacity: 1, y: 0, duration: 0.45, ease: 'back.out(2)', stagger: 0.08 }, '<0.1')
        .to({}, { duration: 1.4 })
      ScrollTrigger.create({
        trigger: svg,
        start: 'top 85%',
        end: 'bottom 10%',
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  const node = (x: number, y: number, label: string, icon: string) => (
    <g>
      <circle cx={x} cy={y} r="30" fill={dark ? 'rgba(255,255,255,0.06)' : '#ffffff'} stroke={soft} strokeWidth="1.5" />
      <path d={icon} transform={`translate(${x - 12} ${y - 12})`} fill="none" stroke={ink} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <text x={x} y={y + 54} textAnchor="middle" fill={ink} style={{ font: '500 15px "Rubik Variable", sans-serif' }}>
        {label}
      </text>
    </g>
  )

  return (
    <svg ref={root} viewBox="0 0 640 300" className={className} role="img" aria-label={`${t.you} → ${t.hub} → ${t.other} / ${t.wallet}`}>
      <defs>
        <radialGradient id="kw-glow">
          <stop offset="0" stopColor="#00A1E0" stopOpacity="0.9" />
          <stop offset="1" stopColor="#00A1E0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="kw-line" gradientUnits="userSpaceOnUse" x1="118" y1="150" x2="330" y2="150">
          <stop offset="0" stopColor="#00A1E0" stopOpacity="0.2" />
          <stop offset="1" stopColor="#00A1E0" />
        </linearGradient>
      </defs>

      {/* routes */}
      <path id="kw-route" d="M118 150 C 190 150, 240 150, 330 150" fill="none" stroke={soft} strokeWidth="2" strokeDasharray="4 7" />
      <path id="kw-a" d="M390 150 C 450 150, 470 80, 550 80" fill="none" stroke={soft} strokeWidth="2" strokeDasharray="4 7" />
      <path id="kw-b" d="M390 150 C 450 150, 470 220, 550 220" fill="none" stroke={soft} strokeWidth="2" strokeDasharray="4 7" />
      <path className="kw-trail" d="M118 150 C 190 150, 240 150, 330 150" fill="none" stroke="url(#kw-line)" strokeWidth="3" strokeLinecap="round" />
      <path className="kw-trail-a" d="M390 150 C 450 150, 470 80, 550 80" fill="none" stroke="#00A1E0" strokeWidth="3" strokeLinecap="round" />
      <path className="kw-trail-b" d="M390 150 C 450 150, 470 220, 550 220" fill="none" stroke="#00A1E0" strokeWidth="3" strokeLinecap="round" />

      {/* you */}
      {/* A small phone: frame, island, two lines of an amount screen and the send button. */}
      <g className="kw-tap">
        <rect x="66" y="104" width="48" height="92" rx="11" fill={dark ? '#0b1220' : '#0b1220'} />
        <rect x="69" y="107" width="42" height="86" rx="8.5" fill={dark ? '#EAF1FA' : '#F4F6FA'} />
        <rect x="82" y="110.5" width="16" height="4.5" rx="2.25" fill="#0b1220" />
        <rect x="74" y="124" width="20" height="3" rx="1.5" fill="#A7B8D6" />
        <rect x="74" y="131" width="30" height="6" rx="2" fill="#002D74" />
        <rect x="74" y="143" width="32" height="12" rx="3" fill="#ffffff" stroke="#E3E9F2" strokeWidth="0.8" />
        <rect x="74" y="175" width="32" height="10" rx="5" fill="#00A1E0" />
      </g>
      <text x="90" y="216" textAnchor="middle" fill={ink} style={{ font: '500 15px "Rubik Variable", sans-serif' }}>
        {t.you}
      </text>
      <text x="90" y="235" textAnchor="middle" fill={muted} style={{ font: '400 12.5px "Rubik Variable", sans-serif' }}>
        {t.bank}
      </text>
      <text className="kw-sent" x="90" y="96" textAnchor="middle" fill="#00A1E0" opacity="0" style={{ font: '500 12.5px "Rubik Variable", sans-serif' }}>
        {t.sent}
      </text>

      {/* hub with stopwatch ring */}
      <g className="kw-hub">
        <circle cx="360" cy="150" r="48" fill={dark ? 'rgba(0,161,224,0.12)' : '#DFF3FC'} />
        <circle cx="360" cy="150" r="48" fill="none" stroke={soft} strokeWidth="4" />
        <circle
          className="kw-ring"
          cx="360"
          cy="150"
          r="48"
          fill="none"
          stroke="#00A1E0"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="302"
          strokeDashoffset="302"
          transform="rotate(-90 360 150)"
        />
        <path d="M352 132 L344 154 H358 L350 170 L374 144 H360 L368 132 Z" fill="#00A1E0" />
      </g>
      <text x="360" y="222" textAnchor="middle" fill={ink} style={{ font: '600 15px "Rubik Variable", sans-serif' }}>
        {t.hub}
      </text>

      {node(580, 80, t.other, 'M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18')}
      {node(580, 220, t.wallet, 'M4 7h14a2 2 0 0 1 2 2v9H4zM4 7l11-3v3M15 12.5h3')}
      <g className="kw-done" opacity="0">
        <circle cx="603" cy="58" r="11" fill="#2BD4A4" />
        <path d="m598 58 4 4 7-8" fill="none" stroke="#000E23" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="kw-done" opacity="0">
        <circle cx="603" cy="198" r="11" fill="#2BD4A4" />
        <path d="m598 198 4 4 7-8" fill="none" stroke="#000E23" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <circle className="kw-packet" cx="90" cy="150" r="16" fill="url(#kw-glow)" opacity="0" />
    </svg>
  )
}
