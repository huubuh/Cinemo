import * as m from 'motion/react-m'
import { useId } from 'react'
import { STATUS_LABELS } from './movieApi.ts'

export default function StatusTabs({ status, onChange }: { status: string; onChange: (status: string) => void }) {
  const underlineId = useId()
  return (
    <div className="flex flex-wrap gap-x-6 sm:gap-x-10" role="group" aria-label="Trạng thái chiếu">
      {Object.entries(STATUS_LABELS).map(([value, label]) => (
        <button
          key={value}
          type="button"
          className="relative min-h-12 font-display text-[2rem] leading-tight font-bold text-input transition-colors hover:text-muted-foreground aria-pressed:text-foreground sm:text-[4rem] lg:text-[6rem]"
          aria-pressed={value === status}
          onClick={() => onChange(value)}
        >
          {label}
          {value === status && (
            <m.span layoutId={underlineId} layoutDependency={status} className="absolute inset-x-0 bottom-0 h-1 bg-primary" />
          )}
        </button>
      ))}
    </div>
  )
}
