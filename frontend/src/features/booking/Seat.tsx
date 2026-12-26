import { cn } from 'cn'
import { formatMoney } from '../../lib/format.ts'
import { SEAT_TYPES, seatClass, seatSpan } from '../cinema/roomTypes.ts'

export default function Seat({ seat, selected, tabStop, onToggle }) {
  const { label, type, price, available } = seat
  return (
    <button
      type="button"
      className={cn(
        seatClass({ type, taken: !available, selected }),
        available ? 'transition-[filter] hover:brightness-125' : 'cursor-not-allowed',
      )}
      style={{ gridRow: seat.rowIndex + 1, gridColumn: `${seat.columnIndex + 2} / span ${seatSpan(type)}` }}
      aria-label={[label, SEAT_TYPES[type].label, available ? formatMoney(price) : 'không còn trống'].join(', ')}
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
