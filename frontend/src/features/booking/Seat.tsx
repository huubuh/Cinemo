import { cn } from 'cn'
import { formatMoney } from '../../lib/format.ts'
import { SEAT_TYPES, seatClass, seatSpan } from '../cinema/roomTypes.ts'
import type { BookableSeat } from './types.ts'

interface SeatProps {
  seat: BookableSeat
  selected: boolean
  tabStop: boolean
  onToggle: (seat: BookableSeat) => void
}

export default function Seat({ seat, selected, tabStop, onToggle }: SeatProps) {
  const { label, type, price, available } = seat
  return (
    <button
      type="button"
      className={cn(
        seatClass({ type, taken: !available, selected }),
        available ? 'transition-[filter] hover:brightness-125' : 'cursor-not-allowed',
      )}
      style={{ gridRow: seat.rowIndex + 1, gridColumn: `${seat.columnIndex + 2} / span ${seatSpan(type)}` }}
      aria-label={[label, SEAT_TYPES[type].label, available ? formatMoney(price ?? 0) : 'không còn trống'].join(', ')}
      aria-pressed={available ? selected : undefined}
      disabled={!available}
      tabIndex={tabStop ? 0 : -1}
      data-cell={seat.seatId}
      onClick={() => onToggle(seat)}
    >
      {available && seat.seatNumber}
    </button>
  )
}
