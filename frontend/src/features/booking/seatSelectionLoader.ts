import type { LoaderFunctionArgs } from 'react-router-dom'
import { queryClient } from '../../lib/queryClient.ts'
import { cinemaQuery } from '../cinema/cinemaApi.ts'
import { movieQuery } from '../movie/movieApi.ts'
import { showtimeQuery } from '../showtime/showtimeApi.ts'
import { seatMapQuery } from './bookingApi.ts'

const MAX_WAIT = 400

async function prefetch(id: string) {
  const seatMap = queryClient.prefetchQuery(seatMapQuery(id))
  const showtime = await queryClient.fetchQuery(showtimeQuery(id))
  await Promise.all([
    seatMap,
    queryClient.prefetchQuery(movieQuery(showtime.movieId)),
    queryClient.prefetchQuery(cinemaQuery(showtime.cinemaId)),
  ])
}

// Lỗi để trang tự hiện
export async function seatSelectionLoader({ params }: LoaderFunctionArgs) {
  await Promise.race([
    prefetch(params.id ?? '').catch(() => null),
    new Promise((resolve) => setTimeout(resolve, MAX_WAIT)),
  ])
  return null
}
