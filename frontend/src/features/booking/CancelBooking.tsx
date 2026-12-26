import ConfirmButton from '../../components/ConfirmButton.tsx'
import { bookedSeats, cancelBooking } from './bookingApi.ts'

export default function CancelBooking({ booking }) {
  return (
    <ConfirmButton
      title={`Hủy đơn ghế ${bookedSeats(booking)}?`}
      label="Hủy đơn"
      pendingLabel="Đang hủy…"
      action={() => cancelBooking(booking.id)}
    />
  )
}
