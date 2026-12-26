import type { ReactNode } from 'react'
import { formatMoney } from '../../lib/format.ts'

export function BookingFact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-6">
      <dt className="shrink-0 text-muted-foreground">{label}</dt>
      <dd className="text-right tabular-nums wrap-anywhere">{children}</dd>
    </div>
  )
}

export function BookingTotal({ amount }: { amount: number }) {
  return (
    <div className="flex items-baseline justify-between gap-6">
      <dt>Tổng tiền</dt>
      <dd className="text-2xl font-semibold tabular-nums">{formatMoney(amount)}</dd>
    </div>
  )
}
