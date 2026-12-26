import type { AgeRating } from './types.ts'

export const AGE_RATINGS: Record<AgeRating, string> = {
  P: 'Phù hợp mọi lứa tuổi',
  K: 'Dưới 13 tuổi xem cùng cha mẹ hoặc người giám hộ',
  T13: 'Từ đủ 13 tuổi',
  T16: 'Từ đủ 16 tuổi',
  T18: 'Từ đủ 18 tuổi',
}

interface AgeBadgeProps {
  rating?: AgeRating | null
  showDescription?: boolean
}

export default function AgeBadge({ rating, showDescription = false }: AgeBadgeProps) {
  if (!rating) return null
  return (
    <span className="inline-flex items-center gap-2">
      <span className="rounded border border-input bg-background px-2 py-1 text-xs/none font-semibold">{rating}</span>
      <span className={showDescription ? undefined : 'sr-only'}>{AGE_RATINGS[rating]}</span>
    </span>
  )
}
