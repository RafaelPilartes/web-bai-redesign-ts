import { RATES_SNAPSHOT, RATES_TIME } from '../constants/exchange'
import type { Rate, RatePoint } from '../types/exchange.interface'

export function getRatesSnapshot(): { rates: Rate[]; time: string } {
  return { rates: RATES_SNAPSHOT, time: RATES_TIME }
}

/**
 * EXAMPLE DATA. bancobai.ao publishes no rate history, so this builds a
 * deterministic, made-up 30-day line that ends on today's published value.
 */
export function exampleSeries(endValue: number, days = 30): RatePoint[] {
  let seed = 7
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const walk: number[] = []
  let v = endValue * 0.985
  for (let i = 0; i < days; i++) {
    v += (rand() - 0.42) * endValue * 0.0025
    walk.push(v)
  }
  const gap = endValue - walk[days - 1]
  return walk.map((w, i) => ({ day: `D${i + 1}`, value: w + (gap * i) / (days - 1) }))
}
