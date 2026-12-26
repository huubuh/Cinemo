import type { ReactNode } from 'react'

export function BookingFact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-6">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="min-w-1/3 text-right tabular-nums wrap-anywhere">{children}</dd>
    </div>
  )
}
