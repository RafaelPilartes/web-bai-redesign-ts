export type Locale = 'pt' | 'en'

/** A string written once per locale. */
export type Localized<T = string> = Record<Locale, T>
