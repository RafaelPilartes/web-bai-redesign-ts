import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useLocale } from '../hooks/useLocale'
import { useReducedMotion } from '../hooks/useMediaQuery'
import type { Card } from '../types/card.interface'
import type { CardFinish } from '../types/card.type'
import type { CardStageProps } from '../types/scene.interface'
import { CARD_RATIO, ensureCardFont, makeCardCanvas, paintBack, paintFront } from './cardPainter'

declare global {
  interface Window {
    __sceneReady?: boolean
  }
}

/** Surface per finish: printed gloss, soft matte, metallic foil or pearl coat. */
const FINISH: Record<CardFinish, Partial<THREE.MeshPhysicalMaterial>> = {
  gloss: { roughness: 0.3, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05, iridescence: 0.2, emissiveIntensity: 0.42 },
  matte: { roughness: 0.75, metalness: 0.05, clearcoat: 0.25, clearcoatRoughness: 0.5, iridescence: 0, emissiveIntensity: 0.4 },
  metallic: { roughness: 0.38, metalness: 0.55, clearcoat: 0.7, clearcoatRoughness: 0.2, iridescence: 0.1, emissiveIntensity: 0.3 },
  pearl: { roughness: 0.35, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08, iridescence: 0.6, emissiveIntensity: 0.18 },
}

const W = 3.4
const H = W / CARD_RATIO
const R = 0.17
const D = 0.035

function roundedShape(): THREE.Shape {
  const s = new THREE.Shape()
  const x = -W / 2
  const y = -H / 2
  s.moveTo(x + R, y)
  s.lineTo(x + W - R, y)
  s.quadraticCurveTo(x + W, y, x + W, y + R)
  s.lineTo(x + W, y + H - R)
  s.quadraticCurveTo(x + W, y + H, x + W - R, y + H)
  s.lineTo(x + R, y + H)
  s.quadraticCurveTo(x, y + H, x, y + H - R)
  s.lineTo(x, y + R)
  s.quadraticCurveTo(x, y, x + R, y)
  return s
}

function faceGeometry(shape: THREE.Shape): THREE.ShapeGeometry {
  const g = new THREE.ShapeGeometry(shape, 12)
  const pos = g.attributes.position
  const uv = g.attributes.uv
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) + W / 2) / W, (pos.getY(i) + H / 2) / H)
  }
  return g
}

/** Shared pointer, tracked on the window so the card reacts anywhere on the page. */
const pointer = { x: 0, y: 0 }

function CardMesh({ card, flipRef, interactive, fill, onReady }: Required<Pick<CardStageProps, 'interactive' | 'fill'>> & CardStageProps) {
  const { copy } = useLocale()
  const reduced = useReducedMotion()
  const group = useRef<THREE.Group>(null)
  const spinner = useRef<THREE.Group>(null)
  const viewport = useThree((s) => s.viewport)
  const invalidate = useThree((s) => s.invalidate)

  const shape = useMemo(() => roundedShape(), [])
  const body = useMemo(() => new THREE.ExtrudeGeometry(shape, { depth: D, bevelEnabled: false, curveSegments: 12 }), [shape])
  const face = useMemo(() => faceGeometry(shape), [shape])

  const edge = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.35, metalness: 0.6, clearcoat: 1 }), [])

  const [front] = useState(() => new THREE.CanvasTexture(makeCardCanvas()))
  const [back] = useState(() => new THREE.CanvasTexture(makeCardCanvas()))
  const shown = useRef<Card | null>(null)
  const frontMat = useRef<THREE.MeshPhysicalMaterial>(null)
  const spin = useRef({ t: 1, swapped: true, next: card })

  const paint = (c: Card) => {
    for (const [tex, painter] of [
      [front, () => paintFront((front.image as HTMLCanvasElement).getContext('2d')!, c, copy.common.cardHolder)],
      [back, () => paintBack((back.image as HTMLCanvasElement).getContext('2d')!, c, copy.common.cardBack)],
    ] as const) {
      painter()
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = 8
      tex.needsUpdate = true
    }
    edge.color.set(c.look.stops[c.look.stops.length - 1])
    const f = FINISH[c.look.finish]
    Object.assign(frontMat.current ?? {}, f)
    if (frontMat.current) frontMat.current.needsUpdate = true
    shown.current = c
    invalidate()
  }

  // First paint waits for the font so the name on the card is in Rubik.
  useEffect(() => {
    let alive = true
    ensureCardFont().then(() => {
      if (!alive) return
      paint(card)
      requestAnimationFrame(() => {
        window.__sceneReady = true
        onReady?.()
      })
    })
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Changing card: a full turn, swapping the artwork while the card is edge-on.
  useEffect(() => {
    if (!shown.current || shown.current.id === card.id) return
    if (reduced) {
      paint(card)
      return
    }
    spin.current = { t: 0, swapped: false, next: card }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card.id, reduced])

  // Repaint when the language changes (the holder line is translated).
  useEffect(() => {
    if (shown.current) paint(shown.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [copy])

  useEffect(() => {
    if (!interactive) return
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [interactive])

  useFrame((state, delta) => {
    const g = group.current
    const s = spinner.current
    if (!g || !s) return
    const dt = Math.min(delta, 1 / 30)
    const flip = (flipRef?.current ?? 0) * Math.PI
    const px = interactive && !reduced ? pointer.x : 0
    const py = interactive && !reduced ? pointer.y : 0
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, flip + px * 0.38, 6, dt)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, py * 0.28 - 0.05, 6, dt)
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, reduced ? 0 : -0.08 + px * 0.04, 4, dt)
    if (!reduced) g.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.05

    const sp = spin.current
    if (sp.t < 1) {
      sp.t = Math.min(1, sp.t + dt / 0.95)
      const e = sp.t < 0.5 ? 4 * sp.t ** 3 : 1 - Math.pow(-2 * sp.t + 2, 3) / 2
      s.rotation.y = e * Math.PI * 2
      if (!sp.swapped && sp.t > 0.34) {
        paint(sp.next)
        sp.swapped = true
      }
    } else s.rotation.y = 0

    const target = Math.min(1, (viewport.width * fill) / W, (viewport.height * 0.8) / H)
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, target, 8, dt))
  })

  return (
    <group ref={group} rotation={[0, 0, -0.08]}>
      <group ref={spinner}>
        <mesh geometry={body} material={edge} position={[0, 0, -D / 2]} />
        <mesh geometry={face} position={[0, 0, D / 2 + 0.0015]}>
          <meshPhysicalMaterial
            ref={frontMat}
            map={front}
            emissiveMap={front}
            emissive="#ffffff"
            emissiveIntensity={0.42}
            roughness={0.32}
            metalness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={0.35}
            iridescenceIOR={1.4}
          />
        </mesh>
        <mesh geometry={face} position={[0, 0, -D / 2 - 0.0015]} rotation={[0, Math.PI, 0]}>
          <meshPhysicalMaterial map={back} emissiveMap={back} emissive="#ffffff" emissiveIntensity={0.35} roughness={0.45} metalness={0.2} clearcoat={0.8} clearcoatRoughness={0.12} />
        </mesh>
      </group>
    </group>
  )
}

/** Studio light ring that turns with the pointer, so reflections slide across the card. */
function Studio({ interactive }: { interactive: boolean }) {
  const rig = useRef<THREE.Group>(null)
  const reduced = useReducedMotion()
  useFrame((_, delta) => {
    if (!rig.current) return
    const px = interactive && !reduced ? pointer.x : 0
    const py = interactive && !reduced ? pointer.y : 0
    rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, px * 1.1, 4, delta)
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, py * 0.6, 4, delta)
  })
  return (
    <Environment frames={interactive && !reduced ? Infinity : 1} resolution={128}>
      <group ref={rig}>
        <Lightformer form="rect" intensity={3.2} color="#ffffff" position={[0, 2.4, 5]} scale={[6, 0.6, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#8fd8ff" position={[-5, 0, 2]} rotation={[0, Math.PI / 2, 0]} scale={[3, 6, 1]} />
        <Lightformer form="ring" intensity={2.2} color="#ffffff" position={[4, -1, 4]} scale={1.6} />
        <Lightformer form="rect" intensity={0.6} color="#00a1e0" position={[0, -4, 1]} rotation={[Math.PI / 2, 0, 0]} scale={[10, 10, 1]} />
      </group>
    </Environment>
  )
}

export default function CardScene({ card, flipRef, interactive = true, fill = 0.7, onReady, className = '' }: CardStageProps) {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '120px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className={className} aria-hidden="true" data-card-stage>
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 9], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ pointerEvents: 'none' }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 4, 6]} intensity={1.1} />
        <Studio interactive={interactive} />
        <CardMesh card={card} flipRef={flipRef} interactive={interactive} fill={fill} onReady={onReady} />
      </Canvas>
    </div>
  )
}
