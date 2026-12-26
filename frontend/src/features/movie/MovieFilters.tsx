import type { NavigateOptions } from 'react-router-dom'
import SearchField from '../../components/SearchField.tsx'
import CategoryFilter from './CategoryFilter.tsx'

interface MovieFiltersProps {
  q: string
  categoryId: string
  onChange: (changes: Record<string, string>, options?: NavigateOptions) => void
}

export default function MovieFilters({ q, categoryId, onChange }: MovieFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3 max-sm:w-full">
      <SearchField label="Tìm theo tên phim" value={q} onChange={(next) => onChange({ q: next }, { replace: true })} />
      <CategoryFilter value={categoryId} onChange={(category) => onChange({ category })} />
    </div>
  )
}
