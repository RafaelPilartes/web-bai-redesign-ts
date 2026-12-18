import type { Localized } from './locale.type'

export interface ProductFact {
  label: Localized
  value: Localized
}

export interface Product {
  id: string
  name: Localized
  summary: Localized
  facts: ProductFact[]
  source: string
}

export interface ProductGroup {
  id: string
  title: Localized
  items: { name: Localized; source: string }[]
}
