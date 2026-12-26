import { useQuery } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import QueryContent from '../../components/QueryContent.tsx'
import StatusBadge from '../../components/StatusBadge.tsx'
import { formatMoment } from '../../lib/date.ts'
import { formatMoney } from '../../lib/format.ts'
import { adminBookingQuery, STATUS_TONES } from './bookingAdminApi.ts'
import BookingCharges from './BookingCharges.tsx'
import { BookingFact } from './BookingFact.tsx'
import { BOOKING_STATUSES } from './bookingApi.ts'
import type { AdminBooking, Booking } from './types.ts'

export default function AdminBookingDetail({ booking }: { booking: AdminBooking }) {
  const query = useQuery(adminBookingQuery(booking.id))

  return <QueryContent query={query}>{(detail) => <Detail booking={booking} detail={detail} />}</QueryContent>
}

function Detail({ booking, detail }: { booking: AdminBooking; detail: Booking }) {
  const place = [booking.cinemaName, booking.roomName].filter(Boolean).join(', ')
  const facts: [label: string, value: ReactNode][] = [
    ['Trạng thái', <StatusBadge tone={STATUS_TONES[detail.status]}>{BOOKING_STATUSES[detail.status]}</StatusBadge>],
    ['Khách', booking.customerName],
    ['Email', booking.customerEmail],
    ['Phim', booking.movieTitle],
    ['Suất', booking.startsAt && formatMoment(booking.startsAt)],
    ['Rạp', place],
    ['Đặt lúc', formatMoment(detail.createdAt)],
    ['Xác nhận lúc', detail.confirmedAt && formatMoment(detail.confirmedAt)],
  ]

  return (
    <div className="flex flex-col gap-6">
      <dl className="flex flex-col gap-3">
        {facts.map(
          ([label, value]) =>
            value && (
              <BookingFact key={label} label={label}>
                {value}
              </BookingFact>
            ),
        )}
      </dl>
      <ul className="flex flex-col gap-3 border-t border-border pt-6">
        {detail.seats.map((seat) => {
          const ticket = detail.tickets.find(({ seatLabel }) => seatLabel === seat.seatLabel)
          return (
            <li key={seat.seatId} className="flex justify-between gap-6">
              <div>
                <p className="font-semibold">Ghế {seat.seatLabel}</p>
                {ticket && (
                  <p className="text-sm text-muted-foreground wrap-anywhere">
                    {ticket.code}
                    {ticket.status === 'USED' && ', đã sử dụng'}
                  </p>
                )}
              </div>
              <p className="tabular-nums">{formatMoney(seat.price)}</p>
            </li>
          )
        })}
      </ul>
      <dl className="flex flex-col gap-3 border-t border-border pt-6">
        <BookingCharges booking={detail} />
      </dl>
    </div>
  )
}
