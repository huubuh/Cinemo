import { useQuery } from '@tanstack/react-query'
import { cinemaQuery } from '../cinema/cinemaApi.ts'
import { movieQuery } from '../movie/movieApi.ts'
import { showtimeQuery } from './showtimeApi.ts'

export function useShowtimeDetails(showtimeId: string) {
  const query = useQuery(showtimeQuery(showtimeId))
  const showtime = query.data
  const { data: movie } = useQuery({ ...movieQuery(showtime?.movieId ?? ''), enabled: Boolean(showtime) })
  const { data: cinema } = useQuery({ ...cinemaQuery(showtime?.cinemaId ?? ''), enabled: Boolean(showtime) })
  return { query, showtime, movie, cinema }
}
