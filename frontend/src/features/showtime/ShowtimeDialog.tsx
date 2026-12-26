import { useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'
import ConfirmButton from '../../components/ConfirmButton.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { formatInstantDate, formatTimeRange } from '../../lib/date.ts'
import { seatMapQuery } from '../booking/bookingApi.ts'
import type { ShowtimeSeat } from '../booking/types.ts'
import type { Movie } from '../movie/types.ts'
import { cancelShowtime } from './showtimeAdminApi.ts'
import { roomLabel } from './showtimeApi.ts'
import type { Showtime } from './types.ts'

interface ShowtimeDialogProps {
  showtime: Showtime
  movie?: Movie
  onClose: () => void
}

export default function ShowtimeDialog({ showtime, movie, onClose }: ShowtimeDialogProps) {
  const { data, isLoadingError } = useQuery({ ...seatMapQuery(showtime.id), refetchInterval: false })
  const seats = data?.seats ?? []
  const count = (status: ShowtimeSeat['status']) => seats.filter((seat) => seat.status === status).length
  const sold = count('BOOKED')
  const held = count('HELD')
  const total = seats.length - count('BLOCKED')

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
            description={data ? cancelNote(sold, held) : UNKNOWN_NOTE}
            label="Hủy suất"
            pendingLabel="Đang hủy…"
            action={handleCancel}
          />
        </div>
      )}
    </Dialog>
  )
}

const UNKNOWN_NOTE = 'Đơn đang giữ ghế sẽ bị hủy theo. Vé đã bán không tự hoàn tiền.'

function cancelNote(sold: number, held: number) {
  return [sold > 0 && `${sold} vé đã bán không tự hoàn tiền.`, held > 0 && `${held} ghế đang giữ sẽ bị nhả.`]
    .filter(Boolean)
    .join(' ')
}
