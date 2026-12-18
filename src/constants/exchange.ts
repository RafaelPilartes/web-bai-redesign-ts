import type { Rate } from '../types/exchange.interface'

/** Rates in AKZ as shown on bancobai.ao/pt/cambios-e-valores at 15:52 on 2026-12-18. */
export const RATES_SNAPSHOT: Rate[] = [
  { code: 'USD', buy: 979.5631, sell: 999.1544 },
  { code: 'EUR', buy: 1049.3084, sell: 1070.2946 },
  { code: 'GBP', buy: 1253.4395, sell: 1278.5083 },
  { code: 'ZAR', buy: 55.378, sell: 56.4856 },
  { code: 'CNY', buy: 146.1448, sell: 149.0677 },
  { code: 'CHF', buy: 1128.6595, sell: 1151.2327 },
]

export const RATES_TIME = '15:52'
