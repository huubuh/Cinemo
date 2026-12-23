import { cn } from 'cn'
import { formatMoney } from '../../lib/format.js'

export const SEAT_TYPES = {
  STANDARD: { label: 'Ghế thường', color: 'bg-seat-standard' },
  VIP: { label: 'Ghế VIP', color: 'bg-seat-vip' },
  COUPLE: { label: 'Ghế đôi', color: 'bg-seat-couple' },
}

export function seatClass({ type, taken, selected }) {
  return cn(
    'flex h-(--seat) items-center justify-center rounded text-xs font-semibold tabular-nums',
    type === 'COUPLE' ? 'w-[calc(var(--seat)*2+6px)]' : 'w-(--seat)',
    taken && 'bg-seat-taken',
    !taken && (selected ? 'bg-primary text-primary-foreground' : SEAT_TYPES[type].color),
  )
}

export default function Seat({ seat, selected, tabStop, onToggle }) {
  const { label, type, price, available } = seat
  return (
    <button
      type="button"
      className={cn(
        seatClass({ type, taken: !available, selected }),
        available ? 'transition-[filter] hover:brightness-125' : 'cursor-not-allowed',
      )}
      style={{ gridRow: seat.rowIndex + 1, gridColumn: `${seat.columnIndex + 2} / span ${type === 'COUPLE' ? 2 : 1}` }}
      aria-label={[label, SEAT_TYPES[type].label, available ? formatMoney(price) : 'không còn trống'].join(', ')}
      aria-pressed={available ? selected : undefined}
      disabled={!available}
      tabIndex={tabStop ? 0 : -1}
      data-seat={seat.seatId}
      onClick={() => onToggle(seat)}
    >
      {available && seat.seatNumber}
    </button>
  )
}
