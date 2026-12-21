import * as m from 'motion/react-m'
import { useId } from 'react'
import { formatDayMonth, formatWeekday, today } from '../../lib/date.js'

export default function DatePicker({ days, value, onChange }) {
  const firstDay = today()
  const highlightId = useId()
  return (
    <m.div
      layoutScroll
      className="-m-1 flex gap-2 overflow-x-auto p-1 [scrollbar-width:none]"
      role="group"
      aria-label="Chọn ngày"
    >
      {days.map((day) => (
        <button
          key={day}
          type="button"
          className="relative isolate flex min-w-24 shrink-0 flex-col items-center rounded border border-border bg-card px-3 py-2 transition-colors hover:border-foreground aria-pressed:border-primary aria-pressed:text-primary-foreground"
          aria-pressed={day === value}
          onClick={() => onChange(day)}
        >
          {day === value && (
            <m.span
              layoutId={highlightId}
              layoutDependency={value}
              className="absolute inset-0 -z-10 rounded-[3px] bg-primary"
            />
          )}
          <span className="text-sm/normal">{day === firstDay ? 'Hôm nay' : formatWeekday(day)}</span>
          <span className="text-lg/normal font-semibold tabular-nums">{formatDayMonth(day)}</span>
        </button>
      ))}
    </m.div>
  )
}
