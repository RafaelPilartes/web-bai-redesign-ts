import { useMemo, useState } from 'react'
import { LOAN_LIMITS } from '../constants/flows'
import { estimateLoan } from '../services/credit.service'

export function useCreditSimulatorViewModel() {
  const [amount, setAmount] = useState(1_500_000)
  const [months, setMonths] = useState(24)
  const [rate, setRate] = useState(18)
  const estimate = useMemo(() => estimateLoan(amount, months, rate), [amount, months, rate])
  const pct = (v: number, min: number, max: number) => `${((v - min) / (max - min)) * 100}%`
  return {
    amount,
    setAmount,
    months,
    setMonths,
    rate,
    setRate,
    estimate,
    fills: {
      amount: pct(amount, LOAN_LIMITS.minAmount, LOAN_LIMITS.maxAmount),
      months: pct(months, LOAN_LIMITS.minMonths, LOAN_LIMITS.maxMonths),
      rate: pct(rate, LOAN_LIMITS.minRate, LOAN_LIMITS.maxRate),
    },
  }
}
