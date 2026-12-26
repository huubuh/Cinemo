import { cn } from 'cn'
import { formatInstantDate, formatTimeRange } from '../../lib/date.ts'
import type { Cinema } from '../cinema/types.ts'
import AgeBadge from '../movie/AgeBadge.tsx'
import MoviePoster from '../movie/MoviePoster.tsx'
import type { Movie } from '../movie/types.ts'
import { POSTER_TRANSITION } from '../movie/usePosterTransition.ts'
import { roomLabel } from './showtimeApi.ts'
import type { Showtime } from './types.ts'
import { SHOWTIME_TRANSITION } from './useShowtimeTransition.ts'

interface ShowtimeInfoProps {
  showtime: Showtime
  movie?: Movie
  cinema?: Cinema
  compact?: boolean
}

export default function ShowtimeInfo({ showtime, movie, cinema, compact = false }: ShowtimeInfoProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-[80px_minmax(0,1fr)] items-start gap-4 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-5',
        compact && 'max-sm:grid-cols-[56px_minmax(0,1fr)] max-sm:gap-3',
      )}
    >
      <MoviePoster title={movie?.title ?? ''} url={movie?.posterUrl} loading="eager" style={POSTER_TRANSITION} />
      <div className="flex min-w-0 flex-col items-start gap-1">
        <h1
          className={cn(
            'mb-1 text-[1.75rem] wrap-anywhere',
            compact && 'max-sm:mb-0 max-sm:line-clamp-1 max-sm:font-sans max-sm:text-base max-sm:font-semibold',
          )}
        >
          {movie?.title ?? 'Suất chiếu'}
        </h1>
        <div className={cn('flex flex-col gap-1', compact && 'max-sm:flex-row max-sm:flex-wrap max-sm:gap-x-2 max-sm:text-sm')}>
          <p className="w-fit font-semibold tabular-nums" style={SHOWTIME_TRANSITION}>
            {formatTimeRange(showtime)}
          </p>
          <p>{formatInstantDate(showtime.startsAt)}</p>
        </div>
        <p className={cn('text-muted-foreground', compact && 'max-sm:text-sm')}>
          {cinema?.name}
          <br />
          {roomLabel(showtime)}
        </p>
        <div className="mt-1">
          <AgeBadge rating={movie?.ageRating} showDescription={movie?.ageRating === 'T18'} />
        </div>
      </div>
    </div>
  )
}

export function ShowtimeInfoSkeleton({ compact = false }: { compact?: boolean }) {
  return <div className={cn('h-42 rounded bg-muted', compact && 'max-sm:h-27')} role="status" aria-label="Đang tải suất chiếu" />
}
