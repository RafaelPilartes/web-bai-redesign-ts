export interface LoanEstimate {
  instalment: number
  total: number
  minSalary: number
}

/** Max share of base salary BAI allows for the instalment (published on the credit pages). */
export const EFFORT_RATE = 0.35

/** French amortisation (fixed instalment). Rate is annual, in percent. */
export function estimateLoan(amount: number, months: number, annualRatePct: number): LoanEstimate {
  const r = annualRatePct / 100 / 12
  const instalment = r === 0 ? amount / months : (amount * r) / (1 - Math.pow(1 + r, -months))
  const total = instalment * months
  return { instalment, total, minSalary: instalment / EFFORT_RATE }
}
