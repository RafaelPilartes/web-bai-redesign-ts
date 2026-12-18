export type CardId = 'multicaixa' | 'multimarca' | 'kamba' | 'credito-multicaixa' | 'classic' | 'taag' | 'flex'

export type CardKind = 'debit' | 'credit' | 'prepaid'

/** Our own motif for each card, echoing the kind of artwork the real card has. */
export type CardPattern = 'rosettes' | 'mesh' | 'lattice' | 'painted' | 'halftone' | 'clouds' | 'arrows'

/** Surface finish, used by the 3D material and the lite sheen. */
export type CardFinish = 'gloss' | 'matte' | 'metallic' | 'pearl'

export type CardFilter = 'all' | CardKind
