import { Link } from 'react-router-dom'
import { formatDayMonth } from '../../lib/date.ts'
import { formatDuration } from '../../lib/format.ts'
import { categoryNames } from './categoryNames.ts'
import MoviePoster from './MoviePoster.tsx'
import type { Movie } from './types.ts'
import { usePosterTransition } from './usePosterTransition.ts'

export default function UpcomingList({ movies, itemClassName }: { movies: Movie[]; itemClassName?: string }) {
  return (
    <ul className="border-t border-border">
      {movies.map((movie) => (
        <li key={movie.id} className={itemClassName}>
          <UpcomingMovie movie={movie} />
        </li>
      ))}
    </ul>
  )
}

function UpcomingMovie({ movie }: { movie: Movie }) {
  const posterStyle = usePosterTransition(movie.id)
  return (
    <Link
      to={`/movies/${movie.id}`}
      viewTransition
      className="group grid grid-cols-[88px_minmax(0,1fr)_64px] items-center gap-4 border-b border-border py-4 sm:grid-cols-[240px_minmax(0,1fr)_96px] sm:gap-8 sm:py-6"
    >
      <time
        className="font-display text-[2rem] leading-[1.1] font-bold group-hover:text-primary sm:text-[5rem]"
        dateTime={movie.releaseDate}
      >
        {formatDayMonth(movie.releaseDate)}
        <span className="block font-sans text-sm/normal font-normal text-muted-foreground">
          {movie.releaseDate.slice(0, 4)}
        </span>
      </time>
      <div>
        <p className="font-semibold wrap-anywhere group-hover:text-primary sm:mb-1 sm:text-2xl/[1.3]">
          {movie.title}
        </p>
        <p className="text-sm/normal text-muted-foreground">{categoryNames(movie)}</p>
        <p className="text-sm/normal text-muted-foreground">{formatDuration(movie.durationMinutes)}</p>
      </div>
      <MoviePoster title={movie.title} url={movie.posterUrl} style={posterStyle} />
    </Link>
  )
}
