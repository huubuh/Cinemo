import { useQuery } from '@tanstack/react-query'
import { cinemaQuery } from '../cinema/cinemaApi.js'
import { movieQuery } from '../movie/movieApi.js'
import { showtimeQuery } from './showtimeApi.js'

export function useShowtimeDetails(showtimeId) {
  const query = useQuery(showtimeQuery(showtimeId))
  const showtime = query.data
  const { data: movie } = useQuery({ ...movieQuery(showtime?.movieId), enabled: Boolean(showtime) })
  const { data: cinema } = useQuery({ ...cinemaQuery(showtime?.cinemaId), enabled: Boolean(showtime) })
  return { query, showtime, movie, cinema }
}
