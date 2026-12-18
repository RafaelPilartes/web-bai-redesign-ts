import { RateChart } from '../components/illustrations/RateChart'
import { PageHero } from '../components/layout/PageHero'
import { ExampleBadge } from '../components/ui/Badge'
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
  const usd = rates.find((r) => r.code === 'USD')!

  return (
    <>
      <PageHero eyebrow={e.eyebrow} title={e.title} lead={e.lead} source={OFFICIAL.exchange} skeleton />
      <Section tone="light" source={OFFICIAL.exchange}>
        <p className="text-[14px] text-slate tabular">
          {h.at} {time} · {formatDate(CONSULTED_ON, locale)}
        </p>
        <div className="mt-6 overflow-x-auto rounded-[24px] ring-1 ring-mist">
          <table className="w-full text-left text-[15px] tabular sm:text-[15.5px]">
            <thead className="bg-paper text-[13px] text-slate">
              <tr>
                <th scope="col" className="px-4 py-3 font-normal sm:px-5">
                  {locale === 'pt' ? 'Moeda' : 'Currency'}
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
                <tr key={r.code} className="border-t border-mist">
                  <th scope="row" className="px-4 py-3.5 font-normal sm:px-5">
                    <span className="block font-semibold text-navy">{r.code}</span>
                    <span className="block text-[13px] text-slate">{r.name[locale]}</span>
                  </th>
                  <td className="px-4 py-4 text-right sm:px-5">{formatNumber(r.buy, locale)}</td>
                  <td className="px-4 py-4 text-right sm:px-5">{formatNumber(r.sell, locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-12 rounded-[28px] bg-paper p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-[20px] font-semibold text-navy">{e.chartTitle}</h2>
            <ExampleBadge>{copy.common.exampleData}</ExampleBadge>
          </div>
          <p className="mt-2 text-[14px] text-slate">{e.chartNote}</p>
          <div className="mt-6">
            <RateChart points={exampleSeries(usd.sell)} label={`${e.chartTitle}. ${e.chartNote}`} />
          </div>
        </div>
      </Section>
    </>
  )
}
