import { createContext } from 'react'
import { pt } from '../constants/copy/pt'
import type {
  ConceptModalContextValue,
  LocaleContextValue,
  TierContextValue,
  TintContextValue,
} from '../types/context.interface'

export const LocaleContext = createContext<LocaleContextValue>({
  locale: 'pt',
  copy: pt,
  path: (to) => to,
  switchPath: '/en',
})

export const TierContext = createContext<TierContextValue>({ tier: 'full', setTier: () => {} })

export const ConceptModalContext = createContext<ConceptModalContextValue>({ open: () => {} })

export const TintContext = createContext<TintContextValue>({ tint: '#000E23', setTint: () => {} })
