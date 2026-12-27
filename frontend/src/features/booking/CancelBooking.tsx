import ConfirmButton from '../../components/ConfirmButton.tsx'
import { formatMoney } from '../../lib/format.ts'
import { bookedSeats, cancelBooking } from './bookingApi.ts'
import type { Booking } from './types.ts'

export default function CancelBooking({ booking }: { booking: Booking }) {
  const confirmed = booking.status === 'CONFIRMED'
  const name = confirmed ? 'Hủy vé' : 'Hủy đơn'
  return (
    <ConfirmButton
      title={`${name} ghế ${bookedSeats(booking)}?`}
      description={
        confirmed && booking.totalAmount > 0 ? `Hoàn ${formatMoney(booking.totalAmount)} qua VNPAY` : undefined
      }
      label={name}
      pendingLabel="Đang hủy…"
      action={() => cancelBooking(booking.id)}
    />
  )
}
