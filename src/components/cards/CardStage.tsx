import { lazy, Suspense } from 'react'
import { useTier } from '../../hooks/useTier'
import type { CardStageProps } from '../../types/scene.interface'
import { loadCardScene } from '../../services/scenePreload'
import { CssCard } from './CssCard'

const CardScene = lazy(loadCardScene)

/** Full tier: WebGL card (lazy chunk). Lite tier or while loading: the CSS card. */
export function CardStage(props: CardStageProps) {
  const { tier } = useTier()
  if (tier === 'lite') return <CssCard {...props} />
  return (
    <Suspense fallback={<CssCard {...props} onReady={undefined} />}>
      <CardScene {...props} />
    </Suspense>
  )
}
