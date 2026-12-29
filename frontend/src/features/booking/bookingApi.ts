import { queryOptions } from '@tanstack/react-query'
import { apiGet, apiPost, apiPut, type Page } from '../../lib/apiClient.ts'
import { queryClient } from '../../lib/queryClient.ts'
import { SALE_PRODUCTS_KEY } from '../cinema/cinemaApi.ts'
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

export const bookingsQuery = (page = 0, past = false) =>
  queryOptions({
    queryKey: ['me', 'bookings', past, page],
    queryFn: ({ signal }) =>
      apiGet<Page<Booking>>('/bookings/me', { auth: true, params: { page, size: 10, upcoming: String(!past) }, signal }),
    staleTime: 0,
  })

// Khớp hạn hủy ở backend
const CANCEL_DEADLINE = 2 * 60 * 60 * 1000

export const canCancelTicket = (booking: Booking, startsAt: string) =>
  booking.status === 'CONFIRMED' && !booking.productsDeliveredAt && Date.parse(startsAt) - CANCEL_DEADLINE > Date.now()

export const isHeld = (booking: Booking) => booking.status === 'PENDING' && Date.parse(booking.expiresAt) > Date.now()

export const bookedSeats = (booking: Booking, separator = ', ') =>
  booking.seats.map((seat) => seat.seatLabel).join(separator)

export const seatPath = (booking: Booking) => `/showtimes/${booking.showtimeId}?seats=${bookedSeats(booking, ',')}`

export const ticketTotal = (booking: Booking) => booking.seats.reduce((sum, seat) => sum + seat.price, 0)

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
  queryClient.invalidateQueries({ queryKey: ['me'], predicate: ({ queryKey }) => !queryKey.includes(booking.id) })
  queryClient.invalidateQueries(seatMapQuery(booking.showtimeId))
  return booking
}

const refreshStock = () => {
  queryClient.invalidateQueries({ queryKey: [SALE_PRODUCTS_KEY] })
}

export const createBooking = (values: { showtimeId: string; seatIds: string[] }) =>
  saveBooking(apiPost<Booking>('/bookings', values, { auth: true })).finally(refreshStock)

// Đơn có thể vừa đổi trạng thái
const changeBooking = (id: string, request: Promise<Booking>) =>
  saveBooking(request).catch((error) => {
    queryClient.invalidateQueries(bookingQuery(id))
    throw error
  })

export const cancelBooking = (id: string) =>
  changeBooking(id, apiPost<Booking>(`/bookings/${id}/cancel`, undefined, { auth: true })).finally(refreshStock)

export const saveBookingProducts = (id: string, products: Record<string, number>) =>
  changeBooking(id, apiPut<Booking>(`/bookings/${id}/products`, { products }, { auth: true })).finally(refreshStock)

export const saveBookingCoupon = (id: string, code: string) =>
  changeBooking(id, apiPut<Booking>(`/bookings/${id}/coupon`, { code }, { auth: true }))

export const confirmFreeBooking = (id: string) =>
  changeBooking(id, apiPost<Booking>(`/bookings/${id}/confirm`, undefined, { auth: true }))
