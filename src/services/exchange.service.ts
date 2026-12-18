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

/**
 * Indicative conversion with the published rates. The bank buys foreign currency at the
 * "compra" rate and sells it at the "venda" rate, so foreign → Kz uses compra, Kz → foreign
 * uses venda, and two foreign currencies go through the kwanza.
 */
export function convert(amount: number, from: string, to: string, rates: Rate[] = RATES_SNAPSHOT): number {
  if (!Number.isFinite(amount) || from === to) return amount
  const find = (code: string) => rates.find((r) => r.code === code)
  const kz = from === 'AOA' ? amount : amount * (find(from)?.buy ?? NaN)
  return to === 'AOA' ? kz : kz / (find(to)?.sell ?? NaN)
}
