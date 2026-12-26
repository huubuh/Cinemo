import { Link } from 'react-router-dom'
import { formatMoment, formatTime } from '../../lib/date.ts'
import { formatMoney } from '../../lib/format.ts'
import MoviePoster from '../movie/MoviePoster.tsx'
import { useShowtimeDetails } from '../showtime/useShowtimeDetails.ts'
import { BOOKING_STATUSES, bookedSeats, isHeld } from './bookingApi.ts'
import type { Booking } from './types.ts'

export default function BookingCard({ booking }: { booking: Booking }) {
  const { showtime, movie, cinema } = useShowtimeDetails(booking.showtimeId)
  const status = booking.status === 'PENDING' && !isHeld(booking) ? 'EXPIRED' : booking.status
  const ended = status === 'CONFIRMED' && showtime && Date.parse(showtime.endsAt) <= Date.now()
  const active = status === 'PENDING' || (status === 'CONFIRMED' && !ended)
  const statusLabel = status === 'PENDING' ? `Giữ ghế đến ${formatTime(booking.expiresAt)}` : BOOKING_STATUSES[status]
  const label = ended ? 'Đã chiếu' : statusLabel
  return (
    <Link
      to={`/bookings/${booking.id}`}
      className="group grid grid-cols-[72px_minmax(0,1fr)] gap-4 border-t border-border py-6 sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:gap-8"
    >
      <div className={active ? undefined : 'opacity-50'}>
        <MoviePoster title={movie?.title ?? ''} url={movie?.posterUrl} />
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-lg/snug font-semibold wrap-anywhere group-hover:text-primary">
          {movie?.title ?? `Đơn ${booking.code}`}
        </p>
        {showtime && (
          <p className="tabular-nums">{formatMoment(showtime.startsAt)}</p>
        )}
        {showtime && cinema && (
          <p className="text-muted-foreground">
            {cinema.name}, {showtime.roomName}
          </p>
        )}
        <p className="text-muted-foreground">Ghế {bookedSeats(booking)}</p>
      </div>
      <div className="col-start-2 flex flex-wrap items-baseline justify-between gap-x-4 sm:col-start-3 sm:flex-col sm:items-end sm:justify-start">
        <p className={active ? 'font-semibold text-primary' : 'text-muted-foreground'}>{label}</p>
        <p className="font-semibold tabular-nums">{formatMoney(booking.totalAmount)}</p>
      </div>
    </Link>
  )
}
