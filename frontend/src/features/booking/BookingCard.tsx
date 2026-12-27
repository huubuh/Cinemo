import { cn } from 'cn'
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
  const label = status === 'PENDING' ? `Giữ ghế đến ${formatTime(booking.expiresAt)}` : BOOKING_STATUSES[status]
  return (
    <Link
      to={`/bookings/${booking.id}`}
      className="group grid h-full grid-cols-[104px_minmax(0,1fr)] overflow-hidden rounded bg-card transition-colors hover:bg-accent sm:grid-cols-[136px_minmax(0,1fr)]"
    >
      <MoviePoster
        title={movie?.title ?? ''}
        url={movie?.posterUrl}
        className={cn('h-full rounded-none', !active && 'opacity-50')}
      />
      <div className="flex min-w-0 flex-col p-4 sm:px-6">
        {status !== 'CONFIRMED' && (
          <p className={cn('mb-1 text-sm', active ? 'font-semibold text-primary' : 'text-muted-foreground')}>{label}</p>
        )}
        <p className="mb-1 text-lg/snug font-semibold wrap-anywhere">{movie?.title ?? `Đơn ${booking.code}`}</p>
        {showtime && <p className="tabular-nums">{formatMoment(showtime.startsAt)}</p>}
        {showtime && cinema && (
          <p className="text-muted-foreground">
            {cinema.name}, {showtime.roomName}
          </p>
        )}
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap justify-between gap-x-4 border-t border-dashed border-input pt-3">
            <p>Ghế {bookedSeats(booking)}</p>
            <p className="font-semibold tabular-nums">{formatMoney(booking.totalAmount)}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}
