import type { Rate } from '../types/exchange.interface'

/**
 * Real rates in AKZ, copied from the "Divisas" table on bancobai.ao/pt/cambios-e-valores,
 * downloaded on 2026-12-18 at 15:40 Luanda time. The site shows no publication time for the
 * table: its "Actualizado em" label is just the moment the page is served. See bai-audit.md 2.7.
 */
export const RATES_SNAPSHOT: Rate[] = [
  { code: 'USD', name: { pt: 'Dólar dos Estados Unidos', en: 'US dollar' }, buy: 979.5631, sell: 999.1544 },
  { code: 'EUR', name: { pt: 'Euro', en: 'Euro' }, buy: 1049.3084, sell: 1070.2946 },
  { code: 'GBP', name: { pt: 'Libra esterlina', en: 'Pound sterling' }, buy: 1253.4395, sell: 1278.5083 },
  { code: 'ZAR', name: { pt: 'Rand', en: 'South African rand' }, buy: 55.378, sell: 56.4856 },
  { code: 'CNY', name: { pt: 'Yuan', en: 'Chinese yuan' }, buy: 146.1448, sell: 149.0677 },
  { code: 'CHF', name: { pt: 'Franco suíço', en: 'Swiss franc' }, buy: 1128.6595, sell: 1151.2327 },
]

/** When we read the table (Luanda time), not a BAI publication time. */
export const RATES_TIME = '15:40'
