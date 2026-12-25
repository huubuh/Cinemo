import { useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'
import ConfirmButton from '../../components/ConfirmButton.jsx'
import { Dialog } from '../../components/ui/dialog.jsx'
import { formatInstantDate, formatTimeRange } from '../../lib/date.js'
import { seatMapQuery } from '../booking/bookingApi.js'
import { cancelShowtime } from './showtimeAdminApi.js'
import { roomLabel } from './showtimeApi.js'

export default function ShowtimeDialog({ showtime, movie, onClose }) {
  const { data, isLoadingError } = useQuery({ ...seatMapQuery(showtime.id), refetchInterval: false })
  const count = (status) => data?.seats.filter((seat) => seat.status === status).length
  const sold = count('BOOKED')
  const held = count('HELD')
  const total = data && data.seats.length - count('BLOCKED')

  async function handleCancel() {
    await cancelShowtime(showtime)
    onClose()
    toast.success('Đã hủy suất chiếu')
  }

  return (
    <Dialog title={movie?.title} onClose={onClose}>
      <p className="tabular-nums">
        {formatTimeRange(showtime)}, {formatInstantDate(showtime.startsAt)}
      </p>
      <p className="text-muted-foreground">{roomLabel(showtime)}</p>
      <p className="mt-4 min-h-6 font-semibold tabular-nums" aria-live="polite">
        {data && `Đã bán ${sold}/${total} ghế`}
        {held > 0 && `, đang giữ ${held}`}
        {isLoadingError && 'Chưa xem được số vé đã bán'}
      </p>
      {movie?.active === false && <p className="text-destructive">Phim đang ẩn nên khách không thấy suất này</p>}
      {Date.parse(showtime.startsAt) > Date.now() && (
        <div className="mt-6 flex justify-end">
          <ConfirmButton
            variant="outline"
            title={`Hủy suất ${formatTimeRange(showtime)}?`}
            description={cancelNote(sold, held)}
            label="Hủy suất"
            pendingLabel="Đang hủy…"
            action={handleCancel}
          />
        </div>
      )}
    </Dialog>
  )
}

function cancelNote(sold, held) {
  if (sold === undefined) return 'Đơn đang giữ ghế sẽ bị hủy theo. Vé đã bán không tự hoàn tiền.'
  return [sold > 0 && `${sold} vé đã bán không tự hoàn tiền.`, held > 0 && `${held} ghế đang giữ sẽ bị nhả.`]
    .filter(Boolean)
    .join(' ')
}
