import { cn } from 'cn'
import type { ScreenType, SeatType } from './types.ts'

export const SCREEN_TYPES: Record<ScreenType, string> = { TWO_D: '2D', THREE_D: '3D', IMAX: 'IMAX' }

export const SEAT_TYPES: Record<SeatType, { label: string; color: string }> = {
  STANDARD: { label: 'Ghế thường', color: 'bg-seat-standard' },
  VIP: { label: 'Ghế VIP', color: 'bg-seat-vip' },
  COUPLE: { label: 'Ghế đôi', color: 'bg-seat-couple' },
}

export const SEAT_OPTIONS = (Object.keys(SEAT_TYPES) as SeatType[]).map((value) => ({
  value,
  label: SEAT_TYPES[value].label,
}))

export const seatSpan = (type?: SeatType) => (type === 'COUPLE' ? 2 : 1)

interface SeatLook {
  type?: SeatType
  taken?: boolean
  selected?: boolean
}

export function seatClass({ type, taken, selected }: SeatLook) {
  return cn(
    'flex h-(--seat) items-center justify-center rounded text-xs font-semibold tabular-nums',
    type === 'COUPLE' ? 'w-[calc(var(--seat)*2+6px)]' : 'w-(--seat)',
    taken && 'bg-seat-taken',
    !taken && (selected ? 'bg-primary text-primary-foreground' : type && SEAT_TYPES[type].color),
  )
}
