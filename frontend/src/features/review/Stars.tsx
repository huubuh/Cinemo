import { cn } from 'cn'
import { StarIcon } from 'lucide-react'

export const STARS = [1, 2, 3, 4, 5]

export function Star({ filled, className }: { filled: boolean; className?: string }) {
  return <StarIcon className={cn(filled ? 'fill-primary text-primary' : 'text-input', className)} />
}

export default function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex" role="img" aria-label={`${rating} trên 5 sao`}>
      {STARS.map((star) => (
        <Star key={star} filled={star <= rating} className="size-4" />
      ))}
    </span>
  )
}
