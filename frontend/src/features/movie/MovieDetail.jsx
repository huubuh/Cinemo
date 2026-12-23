import { Link, useLocation } from 'react-router-dom'
import { Button } from '../../components/ui/button.jsx'
import { formatDate } from '../../lib/date.js'
import { formatDuration } from '../../lib/format.js'
import AgeBadge from './AgeBadge.jsx'
import { categoryNames } from './categoryNames.js'
import { NOW_SHOWING } from './movieApi.js'
import MoviePoster from './MoviePoster.jsx'
import MovieTitle from './MovieTitle.jsx'
import { POSTER_TRANSITION } from './usePosterTransition.js'

const LAYOUT = 'grid gap-8 sm:grid-cols-[240px_minmax(0,1fr)] sm:gap-10 lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-16'
const POSTER = 'w-[min(60vw,260px)] sm:w-full'
const INFO = 'flex min-w-0 flex-col items-start gap-6'

export default function MovieDetail({ movie, scheduleId }) {
  const { search } = useLocation()
  const facts = [
    ['Khởi chiếu', formatDate(movie.releaseDate)],
    ['Thời lượng', formatDuration(movie.durationMinutes)],
    ['Thể loại', categoryNames(movie)],
    ['Ngôn ngữ', movie.language],
    ['Đạo diễn', movie.director],
    ['Diễn viên', movie.castNames],
  ].filter(([, value]) => value)

  return (
    <article className={LAYOUT}>
      <div className={POSTER}>
        <MoviePoster title={movie.title} url={movie.posterUrl} loading="eager" style={POSTER_TRANSITION} />
      </div>
      <div className={INFO}>
        <MovieTitle title={movie.title} />
        <AgeBadge rating={movie.ageRating} showDescription />
        {movie.description && (
          <p className="max-w-[60ch] wrap-anywhere whitespace-pre-line lg:text-lg/normal">{movie.description}</p>
        )}
        <div className="flex flex-wrap gap-3">
          {scheduleId && (
            <Button asChild>
              <Link to={{ search, hash: scheduleId }}>
                {movie.status === NOW_SHOWING ? 'Đặt vé' : 'Xem lịch chiếu'}
              </Link>
            </Button>
          )}
          {movie.trailerUrl && (
            <Button asChild variant="outline">
              <a href={movie.trailerUrl} target="_blank" rel="noreferrer">
                Xem trailer
              </a>
            </Button>
          )}
        </div>
        <dl className="mt-4 grid w-full gap-x-10 sm:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label} className="border-t border-foreground/20 py-3">
              <dt className="text-sm/normal text-muted-foreground">{label}</dt>
              <dd className="wrap-anywhere">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}

export function MovieDetailSkeleton() {
  return (
    <div className={LAYOUT} role="status" aria-label="Đang tải phim">
      <div className={`${POSTER} aspect-2/3 rounded bg-muted`} />
      <div className={INFO}>
        <div className="h-14 w-full max-w-120 rounded bg-muted" />
        <div className="h-14 w-full max-w-120 rounded bg-muted" />
      </div>
    </div>
  )
}
