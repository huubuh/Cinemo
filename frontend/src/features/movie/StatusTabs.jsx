import { STATUS_LABELS } from './movieApi.js'

export default function StatusTabs({ status, onChange }) {
  return (
    <div className="flex flex-wrap gap-x-6 sm:gap-x-10" role="group" aria-label="Trạng thái chiếu">
      {Object.entries(STATUS_LABELS).map(([value, label]) => (
        <button
          key={value}
          type="button"
          className="min-h-12 font-display text-[2rem] leading-tight font-bold text-input decoration-primary decoration-4 underline-offset-10 transition-colors hover:text-muted-foreground aria-pressed:text-foreground aria-pressed:underline sm:text-[4rem] lg:text-[6rem]"
          aria-pressed={value === status}
          onClick={() => onChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
