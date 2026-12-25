import { cn } from 'cn'

export const SCREEN_TYPES = { TWO_D: '2D', THREE_D: '3D', IMAX: 'IMAX' }

export const SEAT_TYPES = {
  STANDARD: { label: 'Ghế thường', color: 'bg-seat-standard' },
  VIP: { label: 'Ghế VIP', color: 'bg-seat-vip' },
  COUPLE: { label: 'Ghế đôi', color: 'bg-seat-couple' },
}

export const SEAT_OPTIONS = Object.entries(SEAT_TYPES).map(([value, { label }]) => ({ value, label }))

export const seatSpan = (type) => (type === 'COUPLE' ? 2 : 1)

export function seatClass({ type, taken, selected }) {
  return cn(
    'flex h-(--seat) items-center justify-center rounded text-xs font-semibold tabular-nums',
    type === 'COUPLE' ? 'w-[calc(var(--seat)*2+6px)]' : 'w-(--seat)',
    taken && 'bg-seat-taken',
    !taken && (selected ? 'bg-primary text-primary-foreground' : SEAT_TYPES[type].color),
  )
}
