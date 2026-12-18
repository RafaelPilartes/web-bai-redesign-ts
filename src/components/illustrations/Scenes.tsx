import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { type RefObject, useRef } from 'react'
import { useLocale } from '../../hooks/useLocale'
import { useReducedMotion } from '../../hooks/useMediaQuery'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const FONT = '"Rubik Variable", sans-serif'
const SKY = '#00A1E0'
const NAVY = '#002D74'

/** Builds a looping timeline that only plays while the scene is on screen. */
function useLoop(ref: RefObject<SVGSVGElement | null>, build: (tl: gsap.core.Timeline, svg: SVGSVGElement) => void, finalState: (svg: SVGSVGElement) => void) {
  const reduced = useReducedMotion()
  useGSAP(
    () => {
      const svg = ref.current
      if (!svg) return
      if (reduced) return finalState(svg)
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8, paused: true })
      build(tl, svg)
      ScrollTrigger.create({
        trigger: svg,
        start: 'top 90%',
        end: 'bottom 10%',
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      })
    },
    { scope: ref, dependencies: [reduced] },
  )
}

function Phone({ x, y, rot, children }: { x: number; y: number; rot: number; children?: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1.18)`}>
      <rect x="-52" y="-100" width="104" height="200" rx="20" fill="#0b1220" />
      <rect x="-47" y="-95" width="94" height="190" rx="16" fill="#F4F6FA" />
      <rect x="-14" y="-90" width="28" height="7" rx="3.5" fill="#0b1220" />
      <rect x="-47" y="-95" width="94" height="44" rx="16" fill={NAVY} />
      <rect x="-47" y="-66" width="94" height="15" fill={NAVY} />
      {children}
    </g>
  )
}

/** Money flying from one phone to another along an arc: what a KWiK transfer feels like. */
export function TransferFlight({ className = '' }: { className?: string }) {
  const { copy } = useLocale()
  const t = copy.scenes.transfer
  const ref = useRef<SVGSVGElement>(null)
  const ARC = 'M150 170 C 230 30, 410 30, 490 170'
  useLoop(
    ref,
    (tl, svg) => {
      const path = svg.querySelector<SVGPathElement>('#tf-arc')!
      const len = path.getTotalLength()
      const note = svg.querySelector<SVGGElement>('.tf-note')!
      const state = { p: 0 }
      const place = () => {
        const pt = path.getPointAtLength(len * state.p)
        const ahead = path.getPointAtLength(Math.min(len, len * state.p + 1))
        const angle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI
        note.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${angle * 0.6})`)
      }
      tl.set('.tf-trail', { strokeDashoffset: len })
        .set(state, { p: 0, onComplete: place })
        .set(['.tf-got', '.tf-sent'], { autoAlpha: 0, y: 8 })
        .set('.tf-note', { autoAlpha: 0 })
        .to('.tf-send', {
          scale: 0.9,
          duration: 0.12,
          yoyo: true,
          repeat: 1,
          svgOrigin: '138 230',
        })
        .to('.tf-note', { autoAlpha: 1, duration: 0.15 })
        .to('.tf-sent', { autoAlpha: 1, y: 0, duration: 0.3 }, '<')
        .to(state, {
          p: 1,
          duration: 1.05,
          ease: 'power2.inOut',
          onUpdate: place,
        })
        .to('.tf-trail', { strokeDashoffset: 0, duration: 1.05, ease: 'power2.inOut' }, '<')
        .to('.tf-note', {
          autoAlpha: 0,
          scale: 0.6,
          duration: 0.2,
          svgOrigin: '490 170',
        })
        .to('.tf-pulse', { attr: { r: 60 }, autoAlpha: 0, duration: 0.6, ease: 'expo.out' }, '<')
        .set('.tf-pulse', { attr: { r: 10 }, autoAlpha: 0.6 })
        .to('.tf-got', { autoAlpha: 1, y: 0, duration: 0.45, ease: 'back.out(2)' }, '<')
        .to({}, { duration: 1.6 })
    },
    (svg) => {
      gsap.set(svg.querySelectorAll('.tf-got, .tf-sent'), { autoAlpha: 1 })
      gsap.set(svg.querySelector('.tf-trail'), { strokeDashoffset: 0 })
      gsap.set(svg.querySelector('.tf-note'), { autoAlpha: 0 })
    },
  )
  return (
    <svg ref={ref} viewBox="0 -16 640 350" className={className} role="img" aria-label={`${t.you} → ${t.them}: ${t.fast}`}>
      <defs>
        <linearGradient id="tf-g" x1="150" x2="490" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={SKY} stopOpacity="0.15" />
          <stop offset="1" stopColor={SKY} />
        </linearGradient>
        <radialGradient id="tf-glow">
          <stop offset="0" stopColor={SKY} stopOpacity="0.35" />
          <stop offset="1" stopColor={SKY} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="320" cy="150" rx="250" ry="120" fill="url(#tf-glow)" />
      <path id="tf-arc" d={ARC} fill="none" stroke="rgba(0,45,116,0.18)" strokeWidth="2" strokeDasharray="3 7" />
      <path className="tf-trail" d={ARC} fill="none" stroke="url(#tf-g)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="420" />
      <g transform="translate(320 52)">
        <rect x="-86" y="-16" width="172" height="32" rx="16" fill="#fff" stroke="rgba(0,45,116,0.12)" />
        <path d="M-64 -7 -71 3h6l-2 7 8-11h-6l2-6Z" fill={SKY} />
        <text x="10" y="5" textAnchor="middle" fill={NAVY} style={{ font: `600 12.5px ${FONT}` }}>
          {t.fast}
        </text>
      </g>
      <Phone x={128} y={196} rot={-8}>
        <text x="-36" y="-66" fill="#fff" style={{ font: `600 10px ${FONT}` }}>
          {t.you}
        </text>
        <rect x="-36" y="-36" width="72" height="9" rx="4.5" fill="#A7B8D6" />
        <rect x="-36" y="-20" width="50" height="14" rx="4" fill={NAVY} />
        <rect x="-36" y="4" width="72" height="34" rx="9" fill="#fff" stroke="#E3E9F2" />
        <g className="tf-send">
          <rect x="-36" y="60" width="72" height="20" rx="10" fill={SKY} />
        </g>
        <g className="tf-sent">
          <rect x="-30" y="44" width="60" height="12" rx="6" fill="#DFF3FC" />
          <text x="0" y="53" textAnchor="middle" fill="#0070A6" style={{ font: `600 8px ${FONT}` }}>
            {t.sent}
          </text>
        </g>
      </Phone>
      <Phone x={512} y={196} rot={8}>
        <text x="-36" y="-66" fill="#fff" style={{ font: `600 10px ${FONT}` }}>
          {t.them}
        </text>
        <rect x="-36" y="-36" width="72" height="9" rx="4.5" fill="#A7B8D6" />
        <rect x="-36" y="-20" width="58" height="14" rx="4" fill={NAVY} />
        <rect x="-36" y="10" width="72" height="9" rx="4.5" fill="#E3E9F2" />
        <rect x="-36" y="26" width="52" height="9" rx="4.5" fill="#E3E9F2" />
        <circle className="tf-pulse" cx="0" cy="-20" r="10" fill="none" stroke={SKY} strokeWidth="2" opacity="0" />
        <g className="tf-got">
          <rect x="-58" y="-60" width="116" height="32" rx="11" fill="#fff" stroke="rgba(0,45,116,0.15)" />
          <circle cx="-43" cy="-44" r="7" fill={SKY} />
          <path d="m-46 -44 2.2 2.2 4-4.4" fill="none" stroke="#000E23" strokeWidth="1.8" strokeLinecap="round" />
          <text x="-32" y="-41" fill={NAVY} style={{ font: `600 8.6px ${FONT}` }}>
            {t.got}
          </text>
        </g>
      </Phone>
      <g className="tf-note" opacity="0">
        <rect x="-22" y="-13" width="44" height="26" rx="6" fill={SKY} />
        <rect x="-18" y="-9" width="36" height="18" rx="4" fill="none" stroke="rgba(255,255,255,0.6)" />
        <text x="0" y="4" textAnchor="middle" fill="#000E23" style={{ font: `700 9px ${FONT}` }}>
          Kz
        </text>
      </g>
    </svg>
  )
}

/** ATMs around the Multicaixa hub, with pulses running out, and a phone with a cardless code. */
export function AtmNetwork({ className = '' }: { className?: string }) {
  const { copy } = useLocale()
  const t = copy.scenes.atm
  const ref = useRef<SVGSVGElement>(null)
  const atms = [
    [90, 70],
    [70, 200],
    [200, 270],
    [330, 60],
    [380, 250],
    [392, 150],
  ]
  const HUB = [230, 160] as const
  useLoop(
    ref,
    (tl) => {
      tl.set('.an-dot', { autoAlpha: 0 })
      atms.forEach((_, i) => {
        tl.fromTo(
          `.an-dot-${i}`,
          { autoAlpha: 1, attr: { cx: HUB[0], cy: HUB[1] } },
          {
            attr: { cx: atms[i][0] + 18, cy: atms[i][1] + 22 },
            duration: 0.7,
            ease: 'power2.inOut',
          },
          i * 0.18,
        )
        tl.to(`.an-atm-${i} .an-screen`, { fill: SKY, duration: 0.15, yoyo: true, repeat: 1 }, i * 0.18 + 0.6)
        tl.to(`.an-dot-${i}`, { autoAlpha: 0, duration: 0.2 }, i * 0.18 + 0.7)
      })
      tl.fromTo('.an-code text', { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.15, duration: 0.2 }, 0.4)
      tl.to(
        '.an-near',
        {
          scale: 1.15,
          svgOrigin: '348 42',
          duration: 0.3,
          yoyo: true,
          repeat: 3,
        },
        0.2,
      ).to({}, { duration: 1.2 })
    },
    () => {},
  )
  return (
    <svg ref={ref} viewBox="0 0 640 320" className={className} role="img" aria-label={`${t.hub}: ${t.cardless}, ${t.near}`}>
      <defs>
        <radialGradient id="an-glow">
          <stop offset="0" stopColor={SKY} stopOpacity="0.3" />
          <stop offset="1" stopColor={SKY} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={HUB[0]} cy={HUB[1]} r="150" fill="url(#an-glow)" />
      {atms.map(([x, y], i) => (
        <path
          key={i}
          d={`M${HUB[0]} ${HUB[1]} Q ${(HUB[0] + x + 18) / 2} ${Math.min(HUB[1], y) - 30} ${x + 18} ${y + 22}`}
          fill="none"
          stroke="rgba(0,45,116,0.16)"
          strokeWidth="1.6"
          strokeDasharray="3 6"
        />
      ))}
      <g transform={`translate(${HUB[0] - 44} ${HUB[1] - 26})`}>
        <rect width="88" height="52" rx="14" fill={NAVY} />
        <text x="44" y="31" textAnchor="middle" fill="#fff" style={{ font: `600 11.5px ${FONT}` }}>
          {t.hub}
        </text>
      </g>
      {atms.map(([x, y], i) => (
        <g key={i} className={`an-atm-${i}`} transform={`translate(${x} ${y})`}>
          <rect width="36" height="46" rx="6" fill="#fff" stroke="rgba(0,45,116,0.2)" />
          <rect className="an-screen" x="6" y="6" width="24" height="15" rx="2.5" fill="#DFF3FC" />
          <rect x="9" y="27" width="18" height="3" rx="1.5" fill="#A7B8D6" />
          <rect x="9" y="34" width="18" height="6" rx="1.5" fill="#E3E9F2" />
        </g>
      ))}
      {atms.map((_, i) => (
        <circle key={i} className={`an-dot an-dot-${i}`} cx={HUB[0]} cy={HUB[1]} r="5" fill={SKY} opacity="0" />
      ))}
      <g className="an-near">
        <circle cx="348" cy="42" r="11" fill={SKY} />
        <circle cx="348" cy="42" r="4" fill="#fff" />
      </g>
      <text x="366" y="38" fill={NAVY} style={{ font: `600 12px ${FONT}` }}>
        {t.near}
      </text>
      <g transform="translate(540 168) rotate(6)">
        <rect x="-60" y="-118" width="120" height="236" rx="22" fill="#0b1220" />
        <rect x="-55" y="-113" width="110" height="226" rx="18" fill="#F4F6FA" />
        <rect x="-15" y="-108" width="30" height="7" rx="3.5" fill="#0b1220" />
        <text x="0" y="-62" textAnchor="middle" fill={NAVY} style={{ font: `600 10.5px ${FONT}` }}>
          {t.cardless}
        </text>
        <text x="0" y="-36" textAnchor="middle" fill="#44526E" style={{ font: `400 9px ${FONT}` }}>
          {t.code}
        </text>
        <g className="an-code">
          {['4', '8', '1', '·', '9', '0', '2'].map((d, i) => (
            <text key={i} x={-36 + i * 12} y="-6" textAnchor="middle" fill="#000E23" style={{ font: `600 17px ${FONT}` }}>
              {d}
            </text>
          ))}
        </g>
        <rect x="-40" y="20" width="80" height="10" rx="5" fill="#E3E9F2" />
        <rect x="-40" y="38" width="56" height="10" rx="5" fill="#E3E9F2" />
        <rect x="-40" y="80" width="80" height="22" rx="11" fill={SKY} />
      </g>
    </svg>
  )
}

/** A padlock that clicks shut inside a turning shield ring, with the three habits around it. */
export function Padlock({ className = '' }: { className?: string }) {
  const { copy } = useLocale()
  const labels = copy.scenes.lock
  const ref = useRef<SVGSVGElement>(null)
  useLoop(
    ref,
    (tl) => {
      tl.set('.pl-shackle', { y: -26 })
        .set('.pl-badge', { autoAlpha: 0, y: 8 })
        .to('.pl-ring', {
          rotate: 120,
          svgOrigin: '200 165',
          duration: 1.4,
          ease: 'power2.inOut',
        })
        .to('.pl-shackle', { y: 0, duration: 0.35, ease: 'back.in(2)' }, 0.5)
        .to(
          '.pl-body',
          {
            scale: 1.04,
            svgOrigin: '200 190',
            duration: 0.12,
            yoyo: true,
            repeat: 1,
          },
          0.85,
        )
        .to('.pl-key', { fill: SKY, duration: 0.2 }, 0.9)
        .to(
          '.pl-badge',
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.12,
            duration: 0.45,
            ease: 'back.out(2)',
          },
          1,
        )
        .to({}, { duration: 1.8 })
        .to('.pl-key', { fill: '#fff', duration: 0.2 })
    },
    (svg) => gsap.set(svg.querySelectorAll('.pl-badge'), { autoAlpha: 1 }),
  )
  const spots = [
    [92, 46],
    [312, 118],
    [200, 296],
  ]
  return (
    <svg ref={ref} viewBox="0 0 400 320" className={className} role="img" aria-label={labels.join(', ')}>
      <defs>
        <linearGradient id="pl-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B4FA8" />
          <stop offset="1" stopColor={NAVY} />
        </linearGradient>
      </defs>
      <circle cx="200" cy="165" r="118" fill="#DFF3FC" opacity="0.6" />
      <circle className="pl-ring" cx="200" cy="165" r="104" fill="none" stroke={SKY} strokeWidth="3" strokeDasharray="22 14" strokeLinecap="round" />
      <path className="pl-shackle" d="M166 150v-28a34 34 0 0 1 68 0v28" fill="none" stroke="#8FA3C2" strokeWidth="14" strokeLinecap="round" />
      <g className="pl-body">
        <rect x="140" y="148" width="120" height="92" rx="20" fill="url(#pl-body)" />
        <rect x="140" y="148" width="120" height="18" rx="9" fill="rgba(255,255,255,0.12)" />
        <circle className="pl-key" cx="200" cy="186" r="11" fill="#fff" />
        <rect x="196" y="190" width="8" height="24" rx="4" fill="#fff" className="pl-key" />
      </g>
      {labels.map((l, i) => (
        <g key={l} transform={`translate(${spots[i][0]} ${spots[i][1]})`}>
          <g className="pl-badge">
            <rect x={-l.length * 3.6 - 16} y="-15" width={l.length * 7.2 + 32} height="30" rx="15" fill="#fff" stroke="rgba(0,45,116,0.14)" />
            <circle cx={-l.length * 3.6 - 2} cy="0" r="5" fill={SKY} />
            <text x="6" y="4.5" textAnchor="middle" fill={NAVY} style={{ font: `600 12px ${FONT}` }}>
              {l}
            </text>
          </g>
        </g>
      ))}
    </svg>
  )
}

/** A card terminal that prints a paid receipt, a cash-flow chart that grows, an invoice paid early. */
export function BusinessScene({ className = '' }: { className?: string }) {
  const { copy } = useLocale()
  const t = copy.scenes.biz
  const ref = useRef<SVGSVGElement>(null)
  const bars = [40, 62, 54, 80, 96, 118]
  useLoop(
    ref,
    (tl) => {
      tl.set('.bz-bar', { scaleY: 0, transformOrigin: '50% 100%' })
        .set('.bz-paid', { autoAlpha: 0 })
        .set('.bz-invoice', { x: -40, autoAlpha: 0 })
        .to('.bz-screen', { fill: SKY, duration: 0.2 })
        .to('.bz-paid', { autoAlpha: 1, duration: 0.2 }, '<')
        .to('.bz-bar', { scaleY: 1, duration: 0.7, ease: 'expo.out', stagger: 0.08 })
        .to('.bz-invoice', { x: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out' }, '<0.3')
        .to('.bz-check', {
          autoAlpha: 1,
          scale: 1,
          svgOrigin: '522 44',
          duration: 0.4,
          ease: 'back.out(2.5)',
        })
        .to({}, { duration: 1.6 })
        .to(['.bz-screen'], { fill: '#DFF3FC', duration: 0.2 })
        .set('.bz-check', { autoAlpha: 0, scale: 0.5 })
    },
    (svg) =>
      gsap.set(svg.querySelectorAll('.bz-paid, .bz-check, .bz-invoice'), {
        autoAlpha: 1,
      }),
  )
  return (
    <svg ref={ref} viewBox="40 8 516 290" className={className} role="img" aria-label={`${t.paid}, ${t.cash}, ${t.invoice}`}>
      <g transform="translate(70 40)">
        <rect x="0" y="0" width="120" height="200" rx="22" fill={NAVY} />
        <rect className="bz-screen" x="12" y="14" width="96" height="56" rx="10" fill="#DFF3FC" />
        <text className="bz-paid" x="60" y="48" textAnchor="middle" fill="#000E23" style={{ font: `700 13px ${FONT}` }}>
          {t.paid} ✓
        </text>
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={18 + c * 30} y={86 + r * 30} width="24" height="22" rx="6" fill="rgba(255,255,255,0.14)" />))}
      </g>
      <g transform="translate(222 78)">
        <rect width="180" height="190" rx="22" fill="#fff" stroke="rgba(0,45,116,0.12)" />
        <text x="20" y="34" fill={NAVY} style={{ font: `600 13px ${FONT}` }}>
          {t.cash}
        </text>
        {bars.map((h, i) => (
          <rect key={i} className="bz-bar" x={20 + i * 25} y={168 - h} width="16" height={h} rx="5" fill={i === bars.length - 1 ? SKY : '#B9D3F0'} />
        ))}
      </g>
      <g transform="translate(418 36)">
        <g className="bz-invoice">
          <rect width="112" height="84" rx="14" fill="#fff" stroke="rgba(0,45,116,0.14)" />
          <rect x="14" y="16" width="56" height="7" rx="3.5" fill={NAVY} />
          <rect x="14" y="32" width="84" height="5" rx="2.5" fill="#E3E9F2" />
          <rect x="14" y="44" width="70" height="5" rx="2.5" fill="#E3E9F2" />
          <text x="14" y="70" fill="#0070A6" style={{ font: `600 9.5px ${FONT}` }}>
            {t.invoice}
          </text>
        </g>
      </g>
      <g className="bz-check" opacity="0">
        <circle cx="522" cy="44" r="16" fill={SKY} />
        <path d="m515 44 5 5 9-10" fill="none" stroke="#000E23" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}
