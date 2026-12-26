import { useQueries, useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import ErrorMessage from '../../components/ErrorMessage.tsx'
import { formatDuration } from '../../lib/format.ts'
import AgeBadge from '../movie/AgeBadge.tsx'
import { movieQuery } from '../movie/movieApi.ts'
import MoviePoster from '../movie/MoviePoster.tsx'
import type { Movie } from '../movie/types.ts'
import { usePosterTransition } from '../movie/usePosterTransition.ts'
import DatePicker from './DatePicker.tsx'
import NoShowtimes from './NoShowtimes.tsx'
import { showtimesQuery } from './showtimeApi.ts'
import ShowtimeTimes, { ShowtimeTimesSkeleton } from './ShowtimeTimes.tsx'
import type { Showtime } from './types.ts'
import { useScheduleDate } from './useScheduleDate.ts'

export default function CinemaSchedule({ cinemaId }: { cinemaId: string }) {
  const { days, date, setDate } = useScheduleDate()
  const showtimes = useQuery(showtimesQuery({ cinemaId, date }))
  const byMovie = Map.groupBy(showtimes.data ?? [], (showtime) => showtime.movieId)
  // API chỉ trả movieId
  const movies = useQueries({ queries: [...byMovie.keys()].map((id) => movieQuery(id)) })
  const queries = [showtimes, ...movies]
  const failed = queries.find((query) => query.isLoadingError)
  const ready = queries.every((query) => query.data)
  const loadedMovies = movies.flatMap(({ data }) => data ?? [])

  return (
    <section>
      <h2 className="mb-6 sm:mb-8">Lịch chiếu</h2>
      <div className="mb-8">
        <DatePicker days={days} value={date} onChange={setDate} />
      </div>
      {failed && <ErrorMessage query={failed} />}
      {ready &&
        (movies.length > 0 ? (
          <MovieList key={date} movies={loadedMovies} byMovie={byMovie} date={date} />
        ) : (
          <NoShowtimes params={{ cinemaId }} cinemaIds={[cinemaId]} days={days} date={date} onPickDate={setDate} />
        ))}
      {!failed && !ready && <ShowtimeTimesSkeleton />}
    </section>
  )
}

function MovieList({ movies, byMovie, date }: { movies: Movie[]; byMovie: Map<string, Showtime[]>; date: string }) {
  return (
    <ul className="animate-rise">
      {movies.map((movie) => (
        <CinemaMovie key={movie.id} movie={movie} date={date} showtimes={byMovie.get(movie.id) ?? []} />
      ))}
    </ul>
  )
}

function CinemaMovie({ movie, date, showtimes }: { movie: Movie; date: string; showtimes: Showtime[] }) {
  const posterStyle = usePosterTransition(movie.id)
  return (
    <li
      className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 border-t border-border py-6 sm:grid-cols-[120px_minmax(0,1fr)] sm:grid-rows-[auto_1fr] sm:gap-x-8"
    >
      <div className="sm:row-span-2">
        <MoviePoster title={movie.title} url={movie.posterUrl} style={posterStyle} />
      </div>
      <div>
        <Link
          to={`/movies/${movie.id}?date=${date}`}
          viewTransition
          className="inline-flex min-h-11 items-center text-lg/snug font-semibold hover:text-primary"
        >
          {movie.title}
        </Link>
        <p className="flex items-center gap-2 text-sm/normal">
          <AgeBadge rating={movie.ageRating} />
          <span>{formatDuration(movie.durationMinutes)}</span>
        </p>
      </div>
      <div className="col-span-2 sm:col-span-1">
        <ShowtimeTimes showtimes={showtimes} />
      </div>
    </li>
  )
}
