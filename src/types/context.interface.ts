import type { Copy } from './copy.type'
import type { Locale } from './locale.type'
import type { DeviceTier } from './motion.type'

export interface LocaleContextValue {
  locale: Locale
  copy: Copy
  /** Prefixes an app path with the locale (/en/...). */
  path: (to: string) => string
  /** Same page in the other language. */
  switchPath: string
}

export interface TierContextValue {
  tier: DeviceTier
  setTier: (tier: DeviceTier) => void
}

export interface ConceptModalRequest {
  /** What the person tried to do, e.g. "Abrir conta". */
  action: string
  /** Official page where it can be done for real. */
  href: string
}

export interface ConceptModalContextValue {
  open: (request: ConceptModalRequest) => void
}

export interface TintContextValue {
  tint: string
  setTint: (color: string) => void
}
