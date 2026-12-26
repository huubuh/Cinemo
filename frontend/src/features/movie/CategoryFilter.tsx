import { useQuery } from '@tanstack/react-query'
import { cn } from 'cn'
import { ListFilterIcon, XIcon } from 'lucide-react'
import { useRef } from 'react'
import IconButton from '../../components/IconButton.tsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select.tsx'
import { categoriesQuery } from './movieApi.ts'

export default function CategoryFilter({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const triggerRef = useRef<HTMLButtonElement>(null)
  const { data: categories = [] } = useQuery(categoriesQuery)
  const selected = categories.find((category) => category.id === value)

  function handleClear() {
    onChange('')
    triggerRef.current?.focus()
  }

  return (
    <div className="relative">
      <Select value={selected?.id ?? ''} onValueChange={onChange}>
        <SelectTrigger
          ref={triggerRef}
          aria-label="Thể loại"
          className={cn(
            'h-11 w-auto bg-transparent font-semibold hover:bg-accent data-placeholder:text-foreground',
            selected && 'border-primary pr-11 [&>svg]:hidden',
          )}
        >
          <ListFilterIcon className="size-5" />
          <span>
            {selected && 'Thể loại: '}
            <SelectValue placeholder="Thể loại" />
          </span>
        </SelectTrigger>
        <SelectContent className="w-auto min-w-48">
          {categories.map((category) => (
            <SelectItem key={category.id} value={category.id}>
              {category.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {selected && (
        <IconButton icon={XIcon} label="Bỏ lọc thể loại" className="absolute top-0 right-0" onClick={handleClear} />
      )}
    </div>
  )
}
