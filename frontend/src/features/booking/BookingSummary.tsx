import { BookingFact, BookingTotal } from './BookingFact.tsx'
import { bookedSeats } from './bookingApi.ts'
import type { Booking } from './types.ts'

export default function BookingSummary({ booking }: { booking: Booking }) {
  return (
    <dl className="flex flex-col gap-3">
      <BookingFact label="Mã đơn">{booking.code}</BookingFact>
      {/* Vé đã ghi tên ghế */}
      {booking.status !== 'CONFIRMED' && <BookingFact label="Ghế">{bookedSeats(booking)}</BookingFact>}
      <div className="mt-2">
        <BookingTotal amount={booking.totalAmount} />
      </div>
    </dl>
  )
}
