import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select.jsx'

// Select không nhận chuỗi rỗng
const ALL = 'all'

export default function FilterSelect({ label, allLabel, options, value, onChange }) {
  const selected = options.some((option) => option.value === value) ? value : ALL
  return (
    <Select value={selected} onValueChange={(next) => onChange(next === ALL ? '' : next)}>
      <SelectTrigger aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL}>{allLabel}</SelectItem>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
