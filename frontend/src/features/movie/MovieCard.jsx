import { Link } from 'react-router-dom'
import { formatDate } from '../../lib/date.js'
import { formatDuration } from '../../lib/format.js'
import AgeBadge from './AgeBadge.jsx'
import { categoryNames } from './categoryNames.js'
import { UPCOMING } from './movieApi.js'
import MoviePoster from './MoviePoster.jsx'
import { usePosterTransition } from './usePosterTransition.js'

const MAX_CATEGORIES = 2

export default function MovieCard({ movie }) {
  const posterStyle = usePosterTransition(movie.id)
  return (
    <Link to={`/movies/${movie.id}`} className="group block" viewTransition>
      <div className="mb-4 overflow-hidden rounded">
        <div className="transition-transform duration-200 ease-out group-hover:scale-104">
          <MoviePoster title={movie.title} url={movie.posterUrl} style={posterStyle} />
        </div>
      </div>
      <p className="line-clamp-2 font-semibold group-hover:text-primary">{movie.title}</p>
      <p className="mt-2 mb-1 flex min-h-6 items-center gap-2 text-sm/normal">
        <AgeBadge rating={movie.ageRating} />
        <span>
          {movie.status === UPCOMING ? `Từ ${formatDate(movie.releaseDate)}` : formatDuration(movie.durationMinutes)}
        </span>
      </p>
      <p className="truncate text-sm/normal text-muted-foreground">{categoryNames(movie, MAX_CATEGORIES)}</p>
    </Link>
  )
}
