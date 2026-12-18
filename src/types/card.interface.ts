import type { CardId, CardKind, CardPattern } from './card.type'
import type { Localized } from './locale.type'

/** Visual identity of a concept card. Drawn by us, inspired by the real card colours. */
export interface CardLook {
  /** Two gradient stops for the card face. */
  from: string
  to: string
  /** Colour of the pattern and printed text. */
  ink: string
  /** Accent used for the chip glow and the page tint. */
  accent: string
  pattern: CardPattern
  /** Page tint while this card is selected. */
  pageTint: string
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
