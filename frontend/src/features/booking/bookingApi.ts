import { queryOptions } from '@tanstack/react-query'
import { apiGet, apiPost, type Page } from '../../lib/apiClient.ts'
import { queryClient } from '../../lib/queryClient.ts'
import type { Booking, ShowtimeSeatMap } from './types.ts'

export const MAX_SEATS = 8

export const BOOKING_STATUSES: Record<Booking['status'], string> = {
  PENDING: 'Chờ thanh toán',
  CONFIRMED: 'Đã xác nhận',
  CANCELLED: 'Đã hủy',
  EXPIRED: 'Hết thời gian giữ',
}

const POLL_INTERVAL = 15_000
const PAID_POLL_INTERVAL = 2_000

export const seatMapQuery = (showtimeId: string) =>
  queryOptions({
    queryKey: ['seat-map', showtimeId],
    queryFn: ({ signal }) => apiGet<ShowtimeSeatMap>(`/showtimes/${encodeURIComponent(showtimeId)}/seats`, { signal }),
    staleTime: 5_000,
    refetchInterval: POLL_INTERVAL,
  })

export const bookingsQuery = (page = 0) =>
  queryOptions({
    queryKey: ['me', 'bookings', page],
    queryFn: ({ signal }) =>
      apiGet<Page<Booking>>('/bookings/me', { auth: true, params: { page, size: 10 }, signal }),
    staleTime: 0,
  })

export const isHeld = (booking: Booking) => booking.status === 'PENDING' && Date.parse(booking.expiresAt) > Date.now()

export const bookedSeats = (booking: Booking, separator = ', ') =>
  booking.seats.map((seat) => seat.seatLabel).join(separator)

// Chờ VNPAY báo kết quả
export const bookingQuery = (id: string, paid = false) =>
  queryOptions({
    queryKey: ['me', 'booking', id],
    queryFn: ({ signal }) => apiGet<Booking>(`/bookings/${encodeURIComponent(id)}`, { auth: true, signal }),
    refetchInterval: ({ state }) => state.data && isHeld(state.data) && (paid ? PAID_POLL_INTERVAL : POLL_INTERVAL),
  })

async function saveBooking(request: Promise<Booking>) {
  const booking = await request
  queryClient.setQueryData(bookingQuery(booking.id).queryKey, booking)
  queryClient.invalidateQueries({ queryKey: ['me'] })
  queryClient.invalidateQueries(seatMapQuery(booking.showtimeId))
  return booking
}

export const createBooking = (values: { showtimeId: string; seatIds: string[] }) =>
  saveBooking(apiPost<Booking>('/bookings', values, { auth: true }))

// Đơn có thể vừa đổi trạng thái
export const cancelBooking = (id: string) =>
  saveBooking(apiPost<Booking>(`/bookings/${id}/cancel`, undefined, { auth: true })).catch((error) => {
    queryClient.invalidateQueries(bookingQuery(id))
    throw error
  })
