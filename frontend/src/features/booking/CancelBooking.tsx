import ConfirmButton from '../../components/ConfirmButton.tsx'
import { bookedSeats, cancelBooking } from './bookingApi.ts'
import type { Booking } from './types.ts'

export default function CancelBooking({ booking }: { booking: Booking }) {
  return (
    <ConfirmButton
      title={`Hủy đơn ghế ${bookedSeats(booking)}?`}
      label="Hủy đơn"
      pendingLabel="Đang hủy…"
      action={() => cancelBooking(booking.id)}
    />
  )
}
