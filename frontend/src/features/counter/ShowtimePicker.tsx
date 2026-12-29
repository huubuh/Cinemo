import { useQueries, useQuery } from '@tanstack/react-query'
import QueryContent from '../../components/QueryContent.tsx'
import { formatTime } from '../../lib/date.ts'
import AgeBadge from '../movie/AgeBadge.tsx'
import { movieQuery } from '../movie/movieApi.ts'
import DatePicker from '../showtime/DatePicker.tsx'
import NoShowtimes from '../showtime/NoShowtimes.tsx'
import { roomLabel, showtimesQuery } from '../showtime/showtimeApi.ts'
import type { Showtime } from '../showtime/types.ts'
import { useScheduleDate } from '../showtime/useScheduleDate.ts'
import { freeSeatsQuery } from './counterApi.ts'

export default function ShowtimePicker({ cinemaId, onPick }: { cinemaId: string; onPick: (id: string) => void }) {
  const { days, date, setDate } = useScheduleDate()
  const query = useQuery({ ...showtimesQuery({ cinemaId, date }), staleTime: 0 })

  return (
    <div className="flex flex-col gap-6">
      <DatePicker days={days} value={date} onChange={setDate} />
      <QueryContent query={query}>
        {(showtimes) =>
          showtimes.length > 0 ? (
            <MovieShowtimes showtimes={showtimes} onPick={onPick} />
          ) : (
            <NoShowtimes params={{ cinemaId }} cinemaIds={[cinemaId]} days={days} date={date} onPickDate={setDate} />
          )
        }
      </QueryContent>
    </div>
  )
}

function MovieShowtimes({ showtimes, onPick }: { showtimes: Showtime[]; onPick: (id: string) => void }) {
  const byMovie = [...Map.groupBy(showtimes, (showtime) => showtime.movieId)]
  const movies = useQueries({ queries: byMovie.map(([id]) => movieQuery(id)) })
  const { data: freeSeats } = useQuery(freeSeatsQuery(showtimes.map(({ id }) => id)))
  return (
    <ul>
      {byMovie.map(([id, items], index) => (
        <li key={id} className="border-t border-border py-5 first:border-t-0 first:pt-0">
          <div className="mb-3 flex min-h-6 items-center gap-3">
            <p className="font-semibold wrap-anywhere">{movies[index].data?.title}</p>
            <AgeBadge rating={movies[index].data?.ageRating} />
          </div>
          <ul className="flex flex-wrap gap-2">
            {items.map((showtime) => (
              <li key={showtime.id}>
                <button
                  type="button"
                  className="min-h-11 rounded border border-input bg-card px-3 py-2 text-left transition-colors not-disabled:hover:border-primary not-disabled:hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={freeSeats?.get(showtime.id) === 0}
                  onClick={() => onPick(showtime.id)}
                >
                  <span className="block font-semibold tabular-nums">{formatTime(showtime.startsAt)}</span>
                  <span className="block text-sm text-muted-foreground">{roomLabel(showtime)}</span>
                  <span className="block min-h-5 text-sm tabular-nums">{freeLabel(freeSeats?.get(showtime.id))}</span>
                </button>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}

const freeLabel = (count?: number) => (count === 0 ? 'Hết ghế' : count && `${count} ghế trống`)
