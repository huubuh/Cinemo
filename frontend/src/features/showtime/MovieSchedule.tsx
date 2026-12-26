import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import ErrorMessage from '../../components/ErrorMessage.tsx'
import FilterSelect from '../../components/FilterSelect.tsx'
import { today } from '../../lib/date.ts'
import { useUrlParam } from '../../lib/useUrlParam.ts'
import { cinemasQuery } from '../cinema/cinemaApi.ts'
import type { Cinema } from '../cinema/types.ts'
import type { Movie } from '../movie/types.ts'
import DatePicker from './DatePicker.tsx'
import NoShowtimes from './NoShowtimes.tsx'
import { showtimesQuery } from './showtimeApi.ts'
import ShowtimeTimes, { ShowtimeTimesSkeleton } from './ShowtimeTimes.tsx'
import type { Showtime } from './types.ts'
import { useScheduleDate } from './useScheduleDate.ts'

export default function MovieSchedule({ id, movie }: { id: string; movie: Movie }) {
  const firstDay = movie.releaseDate > today() ? movie.releaseDate : today()
  const { days, date, setDate } = useScheduleDate(firstDay, movie.endDate)

  const cinemas = useQuery(cinemasQuery)
  const showtimes = useQuery(showtimesQuery({ movieId: movie.id, date }))
  const failed = [cinemas, showtimes].find((query) => query.isLoadingError)

  const cities = [...new Set(cinemas.data?.map((cinema) => cinema.city))]
  const [city, setCity] = useUrlParam('city', cities)
  const byCinema = Map.groupBy(showtimes.data ?? [], (showtime) => showtime.cinemaId)
  const inCity = cinemas.data?.filter((cinema) => !city || cinema.city === city) ?? []
  const open = inCity.filter((cinema) => byCinema.has(cinema.id))
  const ready = cinemas.data && showtimes.data

  return (
    <section id={id} className="scroll-mt-(--header-height) pt-12 sm:pt-16">
      <h2 className="mb-6 sm:mb-8">Lịch chiếu</h2>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <DatePicker days={days} value={date} onChange={setDate} />
        <div className="lg:w-65 lg:shrink-0">
          <FilterSelect
            label="Thành phố"
            allLabel="Tất cả thành phố"
            options={cities.map((name) => ({ value: name, label: name }))}
            value={city}
            onChange={setCity}
          />
        </div>
      </div>
      {failed && <ErrorMessage query={failed} />}
      {ready &&
        (open.length > 0 ? (
          <CinemaList key={`${date}-${city}`} cinemas={open} byCinema={byCinema} date={date} />
        ) : (
          <NoShowtimes
            params={{ movieId: movie.id }}
            cinemaIds={inCity.map((cinema) => cinema.id)}
            city={city}
            days={days}
            date={date}
            onPickDate={setDate}
          />
        ))}
      {!failed && !ready && <ShowtimeTimesSkeleton />}
    </section>
  )
}

interface CinemaListProps {
  cinemas: Cinema[]
  byCinema: Map<string, Showtime[]>
  date: string
}

function CinemaList({ cinemas, byCinema, date }: CinemaListProps) {
  return (
    <ul className="animate-rise">
      {cinemas.map((cinema) => (
        <li
          key={cinema.id}
          className="grid gap-4 border-t border-border py-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-10"
        >
          <div>
            <Link
              to={`/cinemas/${cinema.id}?date=${date}`}
              className="inline-flex min-h-11 items-center text-lg font-semibold hover:text-primary"
            >
              {cinema.name}
            </Link>
            <p className="text-sm/normal text-muted-foreground">
              {cinema.address}, {cinema.city}
            </p>
          </div>
          <ShowtimeTimes showtimes={byCinema.get(cinema.id) ?? []} />
        </li>
      ))}
    </ul>
  )
}
