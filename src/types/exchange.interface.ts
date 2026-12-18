export interface Rate {
  code: string
  /** Name as published by BAI (pt) and its English equivalent. */
  name: { pt: string; en: string }
  buy: number
  sell: number
}

export interface RatePoint {
  day: string
  value: number
}
