import { XIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/button.tsx'
import { formatMoney } from '../../lib/format.ts'
import { bookedSeats } from './bookingApi.ts'
import { SEAT_TYPES } from '../cinema/roomTypes.ts'
import type { BookableSeat, Booking } from './types.ts'
import { seatLabels } from './useSeatSelection.ts'

interface SeatCartProps {
  selected: BookableSeat[]
  heldBooking?: Booking
  error?: string
  pending: boolean
  onRemove: (seat: BookableSeat) => void
  onHold: () => void
}

export default function SeatCart({ selected, heldBooking, error, pending, onRemove, onHold }: SeatCartProps) {
  const total = selected.reduce((sum, seat) => sum + (seat.price ?? 0), 0)
  const empty = selected.length === 0
  const unchanged =
    heldBooking?.seats.length === selected.length &&
    selected.every((seat) => heldBooking.seats.some((held) => held.seatId === seat.seatId))

  return (
    <aside className="sticky bottom-0 -mx-4 border-t border-border bg-background p-4 sm:-mx-10 sm:px-10 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:pt-6 lg:pb-0">
      {!empty && (
        <ul className="mb-2 hidden flex-col gap-2 lg:flex">
          {selected.map((seat) => (
            <li key={seat.seatId} className="flex min-h-12 items-center gap-2 rounded border border-border pl-3">
              <span className="w-10 text-xl font-semibold tabular-nums">{seat.label}</span>
              <span className="flex-1 text-sm whitespace-nowrap text-muted-foreground">{SEAT_TYPES[seat.type].label}</span>
              <span className="text-sm tabular-nums">{formatMoney(seat.price ?? 0)}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="text-muted-foreground"
                aria-label={`Bỏ ghế ${seat.label}`}
                onClick={() => onRemove(seat)}
              >
                <XIcon className="size-4" />
              </Button>
            </li>
          ))}
        </ul>
      )}
      <div className="lg:sticky lg:bottom-0 lg:bg-background lg:py-4">
        <div className="mb-4 flex items-baseline justify-between gap-4" aria-live="polite">
          {empty ? (
            <p className="text-muted-foreground">Chưa chọn ghế</p>
          ) : (
            <>
              <p className="font-semibold lg:hidden">{seatLabels(selected)}</p>
              <p className="hidden lg:block">Tổng tiền</p>
              <p className="shrink-0 text-2xl font-semibold tabular-nums">{formatMoney(total)}</p>
            </>
          )}
        </div>
        {error && (
          <p className="mb-4 text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
        {heldBooking && !unchanged && !pending && (
          <p className="mb-4 text-sm text-muted-foreground">
            Đổi ghế sẽ hủy đơn đang giữ {bookedSeats(heldBooking)}.{' '}
            <Link to={`/bookings/${heldBooking.id}`} className="font-semibold text-foreground hover:text-primary">
              Xem đơn
            </Link>
          </p>
        )}
        {unchanged && !pending ? (
          <Button asChild size="lg" className="w-full">
            <Link to={`/bookings/${heldBooking.id}`} viewTransition>Quay lại đơn</Link>
          </Button>
        ) : (
          <Button type="button" size="lg" className="w-full" disabled={empty || pending} onClick={onHold}>
            {pending ? 'Đang giữ ghế…' : heldBooking ? 'Đổi ghế' : 'Tiếp tục'}
          </Button>
        )}
      </div>
    </aside>
  )
}
