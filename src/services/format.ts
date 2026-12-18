import type { Locale } from '../types/locale.type'

/** Keeps amounts like "Kz 5 000" on one line. */
export function keepTogether(text: string): string {
  return text.replace(/(Kz|USD) (\d)/g, '$1\u00a0$2').replace(/(\d) (\d{3})/g, '$1\u00a0$2').replace(/(\d) (\d{3})/g, '$1\u00a0$2')
}

const tag = (locale: Locale) => (locale === 'pt' ? 'pt-PT' : 'en-GB')

/** "Kz 1 234 567" in Portuguese, "Kz 1,234,567" in English. */
export function formatKz(value: number, locale: Locale, decimals = 0): string {
  const n = new Intl.NumberFormat(tag(locale), {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: 'always' as unknown as boolean,
  }).format(value)
  return `Kz ${n}`
}

export function formatNumber(value: number, locale: Locale, decimals = 2): string {
  return new Intl.NumberFormat(tag(locale), {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: 'always' as unknown as boolean,
  }).format(value)
}

/** 2026-12-18 → 18-12-2026 (pt) or 18 Dec 2026 (en). */
export function formatDate(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split('-').map(Number)
  if (locale === 'pt') return `${String(d).padStart(2, '0')}-${String(m).padStart(2, '0')}-${y}`
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(y, m - 1, d))
}
