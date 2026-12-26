import { Button } from './ui/button.tsx'

// page đếm từ 0
interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export default function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null
  return (
    <nav className="mt-8 flex items-center justify-center gap-4 tabular-nums" aria-label="Phân trang">
      <Button type="button" variant="outline" size="sm" disabled={page === 0} onClick={() => onChange(page - 1)}>
        Trang trước
      </Button>
      <span>
        {page + 1} / {totalPages}
      </span>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={page >= totalPages - 1}
        onClick={() => onChange(page + 1)}
      >
        Trang sau
      </Button>
    </nav>
  )
}
