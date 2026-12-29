import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useSession } from '../../lib/session.ts'
import { bookingsQuery, isHeld, MAX_SEATS } from './bookingApi.ts'
import type { BookableSeat, Booking, ShowtimeSeatMap } from './types.ts'

const PARAM = 'seats'

export function useSeatSelection(showtimeId: string, seatMap?: ShowtimeSeatMap) {
  const signedIn = useSession((state) => Boolean(state.session))
  const { data: bookings } = useQuery({ ...bookingsQuery(), enabled: signedIn })
  const heldBooking = bookings?.content.find((booking) => booking.showtimeId === showtimeId && isHeld(booking))
  return { ...useSeatPicks(seatMap, heldBooking), heldBooking }
}

// Lưu trên URL để còn sau đăng nhập
export function useSeatPicks(seatMap?: ShowtimeSeatMap, heldBooking?: Booking) {
  const [searchParams, setSearchParams] = useSearchParams()
  const ownSeats = new Set(heldBooking?.seats.map((seat) => seat.seatId))
  const seats: BookableSeat[] = (seatMap?.seats ?? []).map((seat) => ({
    ...seat,
    label: `${seat.rowLabel}${seat.seatNumber}`,
    available: seat.price !== null && (seat.status === 'AVAILABLE' || ownSeats.has(seat.seatId)),
  }))

  const labels = searchParams.get(PARAM)?.split(',') ?? []
  const requested = seats.filter((seat) => labels.includes(seat.label))
  const selected = requested.filter((seat) => seat.available).slice(0, MAX_SEATS)
  const lost = requested.filter((seat) => !seat.available)

  function toggle(seat: BookableSeat) {
    const next = selected.includes(seat) ? selected.filter((other) => other !== seat) : [...selected, seat]
    if (next.length > MAX_SEATS) {
      toast.error(`Mỗi đơn đặt tối đa ${MAX_SEATS} ghế`, { id: 'max-seats' })
      return
    }
    setSearchParams(
      (params) => {
        if (next.length > 0) params.set(PARAM, seatLabels(next, ','))
        else params.delete(PARAM)
        return params
      },
      { replace: true, preventScrollReset: true },
    )
  }

  return { seats, selected, lost, toggle }
}

export const seatLabels = (seats: BookableSeat[], separator = ', ') =>
  seats.map((seat) => seat.label).join(separator)
