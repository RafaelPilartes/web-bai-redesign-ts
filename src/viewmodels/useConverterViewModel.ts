import { useMemo, useState } from 'react'
import { convert, getRatesSnapshot } from '../services/exchange.service'

/** State for the indicative converter: amount, the two currencies and the swap. */
export function useConverterViewModel() {
  const { rates } = getRatesSnapshot()
  const [raw, setRaw] = useState('100')
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('AOA')
  const amount = Number(raw.replace(/\s/g, '').replace(',', '.'))
  const result = useMemo(() => convert(Number.isFinite(amount) ? amount : 0, from, to, rates), [amount, from, to, rates])
  const codes = ['AOA', ...rates.map((r) => r.code)]
  const swap = () => {
    setFrom(to)
    setTo(from)
  }
  const setAmount = (v: string) => setRaw(v.replace(/[^\d.,\s]/g, '').slice(0, 14))
  return { raw, setAmount, from, setFrom, to, setTo, result, codes, swap, valid: Number.isFinite(amount) }
}
