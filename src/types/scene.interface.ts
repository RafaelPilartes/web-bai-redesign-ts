import type { RefObject } from 'react'
import type { Card } from './card.interface'

export interface CardStageProps {
  card: Card
  /** 0 → front, 1 → back. Written by scroll code outside React. */
  flipRef?: RefObject<number>
  /** Follow the pointer with tilt and moving reflections. */
  interactive?: boolean
  /** Fraction of the stage width the card may take. */
  fill?: number
  onReady?: () => void
  className?: string
}
