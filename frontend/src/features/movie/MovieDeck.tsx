import { cn } from 'cn'
import styles from './MovieDeck.module.css'
import MoviePoster from './MoviePoster.tsx'
import type { Movie } from './types.ts'

// position có thể âm hoặc vượt số phim
interface MovieDeckProps {
  movies: Movie[]
  position: number
  onChange: (position: number) => void
  className?: string
}

export default function MovieDeck({ movies, position, onChange, className }: MovieDeckProps) {
  const visible = movies.length > 4 ? 2 : 1
  const reach = visible * 2
  return (
    <div className={cn(styles.deck, className)} role="group" aria-label="Chọn phim nổi bật">
      {Array.from({ length: reach * 2 + 1 }, (_, index) => {
        const offset = index - reach
        const distance = Math.abs(offset)
        const slot = position + offset
        const movie = movies.at(slot % movies.length)!
        return (
          <button
            key={slot}
            type="button"
            className={cn(styles.card, distance > visible && styles.waiting)}
            style={{ '--offset': offset, '--distance': distance, zIndex: reach - distance }}
            aria-label={movie.title}
            aria-pressed={offset === 0}
            onClick={() => onChange(slot)}
          >
            <MoviePoster title={movie.title} url={movie.posterUrl} loading="eager" />
          </button>
        )
      })}
    </div>
  )
}
