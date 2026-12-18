import type { CardFinish, CardId, CardKind, CardPattern } from './card.type'
import type { Localized } from './locale.type'

/**
 * Visual identity of a concept card. Drawn by us; colours sampled from the official card
 * image named in `sourceImage` (see docs/bai-audit.md, section 5.1).
 */
export interface CardLook {
  /** Gradient stops for the card face, light to dark. */
  stops: string[]
  /** Angle of the face gradient in degrees (0 = left to right). */
  angle: number
  /** Colour of the pattern and printed text. */
  ink: string
  /** Accent used for the chip glow and the page tint. */
  accent: string
  /** Second motif colour (e.g. the green in the painted credit card). */
  detail: string
  pattern: CardPattern
  finish: CardFinish
  /** Page tint while this card is selected: the card's own darkest tone. */
  pageTint: string
  /** Official image the colours were sampled from. */
  sourceImage: string
}

export interface CardFact {
  label: Localized
  value: Localized
}

export interface Card {
  id: CardId
  kind: CardKind
  name: Localized
  /** One plain-language line about who the card is for. Rewritten by us. */
  pitch: Localized
  network: Localized
  where: Localized
  facts: CardFact[]
  lossLine: string
  look: CardLook
  /** Printed on the card face, e.g. "Visa", "Multicaixa". Plain text, not a logo. */
  faceLabel: string
  source: string
}
