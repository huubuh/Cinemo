import { queryOptions } from '@tanstack/react-query'
import { apiGet, apiPost } from '../../lib/apiClient.js'
import { queryClient } from '../../lib/queryClient.js'

export const MAX_SEATS = 8

const POLL_INTERVAL = 15_000
const PAID_POLL_INTERVAL = 2_000

export const seatMapQuery = (showtimeId) =>
  queryOptions({
    queryKey: ['seat-map', showtimeId],
    queryFn: ({ signal }) => apiGet(`/showtimes/${encodeURIComponent(showtimeId)}/seats`, { signal }),
    staleTime: 5_000,
    refetchInterval: POLL_INTERVAL,
  })

export const bookingsQuery = (page = 0) =>
  queryOptions({
    queryKey: ['me', 'bookings', page],
    queryFn: ({ signal }) => apiGet('/bookings/me', { auth: true, params: { page, size: 10 }, signal }),
    staleTime: 0,
  })

export const isHeld = (booking) => booking.status === 'PENDING' && Date.parse(booking.expiresAt) > Date.now()

export const bookedSeats = (booking, separator = ', ') => booking.seats.map((seat) => seat.seatLabel).join(separator)

// Chờ VNPAY báo kết quả
export const bookingQuery = (id, paid = false) =>
  queryOptions({
    queryKey: ['me', 'booking', id],
    queryFn: ({ signal }) => apiGet(`/bookings/${encodeURIComponent(id)}`, { auth: true, signal }),
    refetchInterval: ({ state }) => state.data && isHeld(state.data) && (paid ? PAID_POLL_INTERVAL : POLL_INTERVAL),
  })

async function saveBooking(request) {
  const booking = await request
  queryClient.setQueryData(bookingQuery(booking.id).queryKey, booking)
  queryClient.invalidateQueries({ queryKey: ['me'] })
  queryClient.invalidateQueries(seatMapQuery(booking.showtimeId))
  return booking
}

export const createBooking = (values) => saveBooking(apiPost('/bookings', values, { auth: true }))

// Đơn có thể vừa đổi trạng thái
export const cancelBooking = (id) =>
  saveBooking(apiPost(`/bookings/${id}/cancel`, undefined, { auth: true })).catch((error) => {
    queryClient.invalidateQueries(bookingQuery(id))
    throw error
  })
