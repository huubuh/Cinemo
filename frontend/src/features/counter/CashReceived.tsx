import { useId } from 'react'
import { Input } from '../../components/ui/input.tsx'
import { formatMoney } from '../../lib/format.ts'

interface CashReceivedProps {
  value: string
  // Âm khi khách đưa thiếu
  change: number
  onChange: (value: string) => void
}

export default function CashReceived({ value, change, onChange }: CashReceivedProps) {
  const id = useId()
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id}>Khách đưa</label>
        <Input
          id={id}
          type="number"
          min={0}
          step={1000}
          inputMode="numeric"
          className="w-40 text-right tabular-nums"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
      {value && (
        <div className="flex items-baseline justify-between gap-4" aria-live="polite">
          <p>{change < 0 ? 'Còn thiếu' : 'Tiền thối'}</p>
          <p className={`text-xl font-semibold tabular-nums ${change < 0 ? 'text-destructive' : 'text-success'}`}>
            {formatMoney(Math.abs(change))}
          </p>
        </div>
      )}
    </div>
  )
}
