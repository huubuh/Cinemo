import type { ComponentProps } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select.tsx'

// Select không nhận chuỗi rỗng
const ALL = 'all'

export interface SelectOptions {
  label?: string
  allLabel?: string
  placeholder?: string
  options: { value: string; label: string }[]
}

type TriggerProps = Omit<ComponentProps<typeof SelectTrigger>, 'value' | 'onChange'>

interface FilterSelectProps extends SelectOptions, TriggerProps {
  value?: string
  onChange: (value: string) => void
}

export default function FilterSelect({
  label,
  allLabel,
  placeholder,
  options,
  value,
  onChange,
  ...props
}: FilterSelectProps) {
  const selected = options.some((option) => option.value === value) ? value : allLabel ? ALL : ''
  return (
    <Select value={selected} onValueChange={(next) => onChange(next === ALL ? '' : next)}>
      <SelectTrigger aria-label={label} {...props}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {allLabel && <SelectItem value={ALL}>{allLabel}</SelectItem>}
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
