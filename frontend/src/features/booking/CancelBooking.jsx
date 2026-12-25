import ConfirmButton from '../../components/ConfirmButton.jsx'
import { bookedSeats, cancelBooking } from './bookingApi.js'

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
