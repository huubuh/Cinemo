import { formatMoney, formatNumber } from '../../lib/format.ts'
import BookingCharges from './BookingCharges.tsx'
import { BookingFact } from './BookingFact.tsx'
import { bookedSeats, ticketTotal } from './bookingApi.ts'
import type { Booking } from './types.ts'

export default function BookingSummary({ booking }: { booking: Booking }) {
  return (
    <dl className="flex flex-col gap-3">
      <BookingFact label="Mã đơn">{booking.code}</BookingFact>
      {/* Vé đã ghi tên ghế */}
      {booking.status !== 'CONFIRMED' && <BookingFact label="Ghế">{bookedSeats(booking)}</BookingFact>}
      {(booking.products.length > 0 || booking.couponCode) && (
        <BookingFact label="Tiền vé">{formatMoney(ticketTotal(booking))}</BookingFact>
      )}
      <BookingCharges booking={booking} />
      {booking.pointsEarned > 0 && <BookingFact label="Điểm nhận được">+{formatNumber(booking.pointsEarned)}</BookingFact>}
    </dl>
  )
}
