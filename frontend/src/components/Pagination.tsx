import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import * as m from 'motion/react-m'
import IconButton from './IconButton.tsx'
import { Button } from './ui/button.tsx'

// Tối đa 5 ô để vừa 360px, null là dấu …
function pageSlots(page: number, totalPages: number): (number | null)[] {
  const last = totalPages - 1
  if (totalPages <= 5) return Array.from({ length: totalPages }, (_, index) => index)
  if (page <= 1) return [0, 1, 2, null, last]
  if (page >= last - 1) return [0, null, last - 2, last - 1, last]
  return [0, null, page, null, last]
}

// page đếm từ 0
interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export default function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null
  const slots = pageSlots(page, totalPages)
  return (
    <nav className="mt-8 flex items-center justify-center tabular-nums" aria-label="Phân trang">
      <IconButton icon={ChevronLeftIcon} label="Trang trước" disabled={page === 0} onClick={() => onChange(page - 1)} />
      <div className="relative isolate flex">
        <m.span
          className="absolute -z-10 size-11 rounded-md bg-primary"
          initial={false}
          animate={{ x: `${slots.indexOf(page) * 100}%` }}
        />
        {slots.map((slot, index) =>
          slot === null ? (
            <span key={`gap-${index}`} className="w-11 self-center text-center text-muted-foreground">
              …
            </span>
          ) : (
            <Button
              key={slot}
              type="button"
              variant="ghost"
              size="icon"
              className="aria-[current=page]:bg-transparent aria-[current=page]:text-primary-foreground"
              aria-label={`Trang ${slot + 1}`}
              aria-current={slot === page ? 'page' : undefined}
              onClick={() => slot !== page && onChange(slot)}
            >
              {slot + 1}
            </Button>
          ),
        )}
      </div>
      <IconButton
        icon={ChevronRightIcon}
        label="Trang sau"
        disabled={page >= totalPages - 1}
        onClick={() => onChange(page + 1)}
      />
    </nav>
  )
}
