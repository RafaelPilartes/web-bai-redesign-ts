import { useCallback, useState } from 'react'
import { PAYMENT_STEPS } from '../constants/flows'

/** Which screen of the payment is on show. Driven by scroll (pinned) or by buttons. */
export function usePaymentFlowViewModel() {
  const [step, setStep] = useState(0)
  const fromProgress = useCallback((p: number) => {
    setStep(Math.min(PAYMENT_STEPS - 1, Math.max(0, Math.floor(p * PAYMENT_STEPS * 0.999))))
  }, [])
  return {
    step,
    setStep,
    fromProgress,
    next: () => setStep((s) => Math.min(PAYMENT_STEPS - 1, s + 1)),
    prev: () => setStep((s) => Math.max(0, s - 1)),
  }
}
