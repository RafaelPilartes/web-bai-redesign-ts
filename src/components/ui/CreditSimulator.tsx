import { LOAN_LIMITS } from '../../constants/flows'
import { OFFICIAL } from '../../constants/site'
import { useLocale } from '../../hooks/useLocale'
import { formatKz } from '../../services/format'
import { useCreditSimulatorViewModel } from '../../viewmodels/useCreditSimulatorViewModel'
import { ExampleBadge } from './Badge'

/**
 * Example loan simulator. Limits are the published ones for the Online Personal Loan;
 * the rate is made up and labelled as such. No personal data is asked.
 */
export function CreditSimulator() {
  const { copy, locale } = useLocale()
  const t = copy.personal.credit.simulator
  const vm = useCreditSimulatorViewModel()
  const L = LOAN_LIMITS

  const slider = (id: string, label: string, value: string, input: React.ReactNode) => (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[14px] text-slate">
          {label}
        </label>
        <output htmlFor={id} className="text-[18px] font-medium tracking-[-0.01em] text-abyss tabular">
          {value}
        </output>
      </div>
      <div className="mt-2">{input}</div>
    </div>
  )

  return (
    <div className="grid overflow-hidden rounded-[32px] bg-white ring-1 ring-mist lg:grid-cols-[1.2fr_1fr]">
      <div className="p-6 sm:p-9">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-navy">{t.title}</h3>
          <ExampleBadge>{copy.common.example}</ExampleBadge>
        </div>
        <p className="mt-3 max-w-[52ch] rounded-2xl bg-amber/15 p-3.5 text-[14px] leading-snug text-[#6b4700]">{t.warning}</p>
        <div className="mt-8 space-y-7">
          {slider(
            'sim-amount',
            t.amount,
            formatKz(vm.amount, locale),
            <input
              id="sim-amount"
              type="range"
              className="range"
              min={L.minAmount}
              max={L.maxAmount}
              step={50_000}
              value={vm.amount}
              onChange={(e) => vm.setAmount(Math.max(L.minAmount, Number(e.target.value)))}
              style={{ ['--fill' as string]: vm.fills.amount }}
            />,
          )}
          {slider(
            'sim-months',
            t.term,
            `${vm.months} ${t.months}`,
            <input
              id="sim-months"
              type="range"
              className="range"
              min={L.minMonths}
              max={L.maxMonths}
              step={1}
              value={vm.months}
              onChange={(e) => vm.setMonths(Number(e.target.value))}
              style={{ ['--fill' as string]: vm.fills.months }}
            />,
          )}
          {slider(
            'sim-rate',
            t.rate,
            `${vm.rate}%`,
            <input
              id="sim-rate"
              type="range"
              className="range"
              min={L.minRate}
              max={L.maxRate}
              step={0.5}
              value={vm.rate}
              onChange={(e) => vm.setRate(Number(e.target.value))}
              style={{ ['--fill' as string]: vm.fills.rate }}
            />,
          )}
        </div>
      </div>
      <div className="flex flex-col justify-between bg-navy p-6 text-white sm:p-9">
        <div aria-live="polite">
          <p className="text-[14px] text-haze">{t.instalment}</p>
          <p className="mt-1 text-[clamp(2.2rem,1.4rem+2.4vw,3.4rem)] leading-none font-semibold tracking-[-0.035em] tabular">{formatKz(vm.estimate.instalment, locale)}</p>
          <dl className="mt-8 space-y-4 text-[15px]">
            <div className="flex justify-between gap-4 border-t border-white/15 pt-4">
              <dt className="text-haze">{t.total}</dt>
              <dd className="font-medium tabular">{formatKz(vm.estimate.total, locale)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-white/15 pt-4">
              <dt className="text-haze">{t.salary}</dt>
              <dd className="font-medium tabular">{formatKz(vm.estimate.minSalary, locale)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-[13px] text-haze">{t.salaryNote}</p>
        </div>
        <a href={OFFICIAL.simulator} target="_blank" rel="noreferrer noopener" className="press mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-[15px] font-medium text-navy hover:bg-sky-100">
          {t.official} ↗
        </a>
      </div>
    </div>
  )
}
