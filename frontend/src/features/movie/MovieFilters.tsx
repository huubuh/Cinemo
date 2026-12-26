import { useQuery } from '@tanstack/react-query'
import { SearchIcon, XIcon } from 'lucide-react'
import type { FormEvent } from 'react'
import type { NavigateOptions } from 'react-router-dom'
import FilterSelect from '../../components/FilterSelect.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Input } from '../../components/ui/input.tsx'
import { categoriesQuery } from './movieApi.ts'

interface MovieFiltersProps {
  q: string
  categoryId: string
  onChange: (changes: Record<string, string>, options?: NavigateOptions) => void
}

export default function MovieFilters({ q, categoryId, onChange }: MovieFiltersProps) {
  const { data: categories = [] } = useQuery(categoriesQuery)

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onChange({ q: String(new FormData(event.currentTarget).get('q')).trim() })
  }

  return (
    <div className="mt-6 mb-10 grid gap-3 sm:mt-8 sm:mb-12 sm:grid-cols-[minmax(0,1fr)_260px] sm:gap-4">
      <form className="flex gap-2" role="search" onSubmit={handleSearch}>
        <div className="relative flex-1">
          <SearchIcon
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            key={q}
            className="px-12 [&::-webkit-search-cancel-button]:hidden"
            type="search"
            name="q"
            aria-label="Tên phim"
            defaultValue={q}
            maxLength={255}
            placeholder="Tìm theo tên phim"
          />
          {q && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute top-0.5 right-0.5"
              aria-label="Xóa từ khóa"
              onClick={() => onChange({ q: '' })}
            >
              <XIcon />
            </Button>
          )}
        </div>
        <Button type="submit" variant="outline" size="lg">
          Tìm
        </Button>
      </form>
      <FilterSelect
        label="Thể loại"
        allLabel="Tất cả thể loại"
        options={categories.map((category) => ({ value: category.id, label: category.name }))}
        value={categoryId}
        onChange={(category) => onChange({ category })}
      />
    </div>
  )
}
