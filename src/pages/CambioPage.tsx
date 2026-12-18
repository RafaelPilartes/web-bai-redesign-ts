import { useState } from 'react'
import { CurrencyConverter } from '../components/exchange/CurrencyConverter'
import { RateChart } from '../components/illustrations/RateChart'
import { PageHero } from '../components/layout/PageHero'
import { ExampleBadge } from '../components/ui/Badge'
import { Flag } from '../components/ui/Flag'
import { ScrollBand } from '../components/ui/ScrollBand'
import { Section } from '../components/ui/Section'
import { CONSULTED_ON, OFFICIAL } from '../constants/site'
import { useLocale } from '../hooks/useLocale'
import { exampleSeries, getRatesSnapshot } from '../services/exchange.service'
import { formatDate, formatNumber } from '../services/format'

export function CambioPage() {
  const { copy, locale } = useLocale()
  const e = copy.exchange
  const h = copy.home.exchange
  const { rates, time } = getRatesSnapshot()
  const [chartCode, setChartCode] = useState('USD')
  const chartRate = rates.find((r) => r.code === chartCode) ?? rates[0]

  return (
    <>
      <PageHero eyebrow={e.eyebrow} title={e.title} lead={e.lead} source={OFFICIAL.exchange} />
      <ScrollBand
        tone="dark"
        label={e.tableTitle}
        items={rates.map((r) => (
          <span key={r.code} className="flex items-center gap-3 text-[18px] sm:text-[22px]">
            <Flag code={r.code} size={30} />
            <span className="font-semibold tracking-[0.02em]">{r.code}</span>
            <span className="text-haze tabular">
              {formatNumber(r.buy, locale)} / {formatNumber(r.sell, locale)}
            </span>
          </span>
        ))}
      />
      <Section tone="light" source={OFFICIAL.exchange}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-navy">{e.tableTitle}</h2>
              <p className="text-[14px] text-slate tabular">
                {h.at} {time} · {formatDate(CONSULTED_ON, locale)}
              </p>
            </div>
            <div className="mt-5 overflow-x-auto rounded-[24px] ring-1 ring-mist">
              <table className="w-full text-left text-[15px] tabular sm:text-[15.5px]">
                <thead className="bg-paper text-[13px] text-slate">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-normal sm:px-5">
                      {e.currency}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-normal sm:px-5">
                      {h.buy} (Kz)
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-normal sm:px-5">
                      {h.sell} (Kz)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rates.map((r) => (
                    <tr key={r.code} className="border-t border-mist transition-colors hover:bg-paper/70">
                      <th scope="row" className="px-4 py-3.5 font-normal sm:px-5">
                        <span className="flex items-center gap-3">
                          <Flag code={r.code} size={30} />
                          <span>
                            <span className="block font-semibold text-navy">{r.code}</span>
                            <span className="hidden text-[13px] text-slate sm:block">{r.name[locale]}</span>
                          </span>
                        </span>
                      </th>
                      <td className="px-4 py-4 text-right sm:px-5">{formatNumber(r.buy, locale)}</td>
                      <td className="px-4 py-4 text-right sm:px-5">{formatNumber(r.sell, locale)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="lg:sticky lg:top-[calc(var(--strip-h)+var(--header-h)+24px)]">
            <CurrencyConverter />
          </div>
        </div>

        <div className="mt-14 rounded-[28px] bg-paper p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-[20px] font-semibold text-navy">{e.chartTitle.replace('USD', chartCode)}</h2>
            <ExampleBadge>{copy.common.exampleData}</ExampleBadge>
          </div>
          <p className="mt-2 text-[14px] text-slate">{e.chartNote}</p>
          <div role="tablist" aria-label={e.chartFor} className="-mx-1 mt-5 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
            {rates.map((r) => {
              const on = r.code === chartCode
              return (
                <button
                  key={r.code}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setChartCode(r.code)}
                  className={`press flex shrink-0 cursor-pointer items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5 text-[14px] font-medium transition-colors ${
                    on ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-mist hover:ring-navy/30'
                  }`}
                >
                  <Flag code={r.code} size={24} />
                  {r.code}
                </button>
              )
            })}
          </div>
          <div className="mt-6" role="tabpanel">
            <RateChart key={chartCode} points={exampleSeries(chartRate.sell)} label={`${e.chartTitle.replace('USD', chartCode)}. ${e.chartNote}`} />
          </div>
        </div>
      </Section>
    </>
  )
}
