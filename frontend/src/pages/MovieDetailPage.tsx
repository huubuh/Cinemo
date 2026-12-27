import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import BackLink from '../components/BackLink.tsx'
import ErrorMessage from '../components/ErrorMessage.tsx'
import { ENDED, movieQuery, UPCOMING } from '../features/movie/movieApi.ts'
import MovieDetail, { MovieDetailSkeleton } from '../features/movie/MovieDetail.tsx'
import MovieReviews from '../features/review/MovieReviews.tsx'
import MovieSchedule from '../features/showtime/MovieSchedule.tsx'
import { SCHEDULE_ID } from '../features/showtime/schedulePath.ts'
import { isNotFound } from '../lib/apiClient.ts'

export default function MovieDetailPage() {
  const { id = '' } = useParams()
  const query = useQuery(movieQuery(id))
  const { data: movie, isPending, isLoadingError, error } = query
  const notFound = isNotFound(error)
  const hasSchedule = movie && movie.status !== ENDED

  return (
    <div className="under-header relative isolate overflow-hidden">
      {movie?.posterUrl && (
        <img
          className="absolute inset-x-0 top-0 -z-10 h-180 w-full mask-b-from-30% object-cover blur-[56px] brightness-32 saturate-150"
          src={movie.posterUrl}
          alt=""
        />
      )}
      <div className="page-container pt-4 pb-16">
        <title>{movie ? `${movie.title} | Cinemo` : 'Cinemo'}</title>
        <BackLink to="/movies">Tất cả phim</BackLink>
        {isPending && <MovieDetailSkeleton />}
        {movie && <MovieDetail movie={movie} scheduleId={hasSchedule ? SCHEDULE_ID : undefined} />}
        {hasSchedule && <MovieSchedule id={SCHEDULE_ID} movie={movie} />}
        {movie && movie.status !== UPCOMING && <MovieReviews movieId={movie.id} />}
        {notFound && <h1>Không tìm thấy phim này</h1>}
        {isLoadingError && !notFound && <ErrorMessage query={query} />}
      </div>
    </div>
  )
}
