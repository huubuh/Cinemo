import type { ReactNode } from 'react'
import { formatNumber } from '../../lib/format.ts'

export default function PointsCard({ points, children }: { points?: number; children: ReactNode }) {
  return (
    <section className="flex items-center justify-between gap-4 rounded bg-card p-4 sm:p-8 lg:flex-col lg:items-stretch lg:gap-8">
      {points !== undefined && (
        <p className="flex items-baseline gap-2" aria-live="polite">
          <span className="font-display text-[3rem] leading-[1.2] font-bold tabular-nums lg:text-[4rem]">
            {formatNumber(points)}
          </span>
          điểm
        </p>
      )}
      {children}
    </section>
  )
}
