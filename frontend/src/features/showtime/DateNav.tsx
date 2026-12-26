import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { useRef } from 'react'
import IconButton from '../../components/IconButton.tsx'
import { Button } from '../../components/ui/button.tsx'
import { addDays, formatLongDate, today } from '../../lib/date.ts'

export default function DateNav({ date, onChange }: { date: string; onChange: (date: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <>
      <div className="flex items-center sm:gap-1">
        <IconButton icon={ChevronLeftIcon} label="Ngày trước" onClick={() => onChange(addDays(date, -1))} />
        <IconButton icon={ChevronRightIcon} label="Ngày sau" onClick={() => onChange(addDays(date, 1))} />
        <div className="relative">
          <Button
            type="button"
            variant="ghost"
            className="px-2 text-base tabular-nums sm:text-xl"
            onClick={() => inputRef.current?.showPicker()}
          >
            {formatLongDate(date)}
            <CalendarIcon className="text-muted-foreground max-sm:hidden" />
          </Button>
          <input
            ref={inputRef}
            type="date"
            className="pointer-events-none absolute inset-0 opacity-0"
            tabIndex={-1}
            aria-hidden="true"
            value={date}
            onChange={({ target }) => target.value && onChange(target.value)}
          />
        </div>
      </div>
      {date !== today() && (
        <Button type="button" variant="outline" size="sm" className="mr-auto" onClick={() => onChange('')}>
          Hôm nay
        </Button>
      )}
    </>
  )
}
