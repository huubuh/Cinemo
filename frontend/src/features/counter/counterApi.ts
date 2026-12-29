import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { apiGet, apiPost, type Page } from '../../lib/apiClient.ts'
import { queryClient } from '../../lib/queryClient.ts'
import { seatMapQuery } from '../booking/bookingApi.ts'
import type { Booking, CounterPayment } from '../booking/types.ts'
import { SALE_PRODUCTS_KEY } from '../cinema/cinemaApi.ts'
import type { GiftRedemption } from '../gift/types.ts'
import type { CheckIn, CurrentShift, FreeSeats, Shift } from './types.ts'

const AUTH = { auth: true }

export const shiftQuery = queryOptions({
  queryKey: ['me', 'shift'],
  queryFn: async ({ signal }) => (await apiGet<CurrentShift | undefined>('/staff/shift', { ...AUTH, signal })) ?? null,
  staleTime: 0,
})

export async function openShift(values: { openingCash: number | '' }) {
  queryClient.setQueryData(shiftQuery.queryKey, await apiPost<CurrentShift>('/staff/shift', values, AUTH))
}

export async function closeShift(values: { closingCash: number | ''; report: string }) {
  const closed = await apiPost<Shift>('/staff/shift/close', values, AUTH)
  queryClient.setQueryData(shiftQuery.queryKey, null)
  return closed
}

export const shiftSalesQuery = (shiftId: string, page: number) =>
  queryOptions({
    queryKey: ['me', 'shift', shiftId, 'sales', page],
    queryFn: ({ signal }) => apiGet<Page<Booking>>('/staff/shift/bookings', { ...AUTH, params: { page }, signal }),
    placeholderData: keepPreviousData,
    staleTime: 0,
  })

const FREE_SEATS_INTERVAL = 15_000

export const freeSeatsQuery = (showtimeIds: string[]) =>
  queryOptions({
    queryKey: ['free-seats', showtimeIds],
    queryFn: ({ signal }) =>
      apiGet<FreeSeats[]>('/staff/showtimes/free-seats', { ...AUTH, params: { ids: showtimeIds.join() }, signal }),
    select: (rows) => new Map(rows.map(({ showtimeId, count }) => [showtimeId, count])),
    staleTime: 0,
    refetchInterval: FREE_SEATS_INTERVAL,
  })

const refreshStock = () => queryClient.invalidateQueries({ queryKey: [SALE_PRODUCTS_KEY] })

interface Sale {
  showtimeId?: string
  seatIds: string[]
  products: Record<string, number>
  paymentMethod: CounterPayment
}

async function changeSale(path: string, showtimeId: string | null | undefined, body?: object) {
  try {
    const order = await apiPost<Booking>(path, body, AUTH)
    queryClient.setQueryData(orderQuery(order.code).queryKey, order)
    return order
  } finally {
    refreshStock()
    if (showtimeId) queryClient.invalidateQueries(seatMapQuery(showtimeId))
  }
}

export const sellAtCounter = (sale: Sale) => changeSale('/staff/bookings', sale.showtimeId, sale)

export const cancelSale = ({ id, showtimeId }: Booking) => changeSale(`/staff/bookings/${id}/cancel`, showtimeId)

export const findOrder = (code: string) => apiGet<Booking>('/staff/bookings', { ...AUTH, params: { code } })

const ORDER_POLL_INTERVAL = 2_000

// Chờ khách trả qua VNPAY
export const orderQuery = (code: string) =>
  queryOptions({
    queryKey: ['me', 'order', code],
    queryFn: () => findOrder(code),
    staleTime: 0,
    refetchInterval: ({ state: { data } }) => data?.status === 'PENDING' && ORDER_POLL_INTERVAL,
  })

export const refundOrder = ({ id, showtimeId }: Booking, reason?: string) =>
  changeSale(`/staff/bookings/${id}/refund`, showtimeId, { reason })

export const importStock = async (products: Record<string, number>) => {
  await apiPost('/staff/stock', { products }, AUTH)
  await refreshStock()
}

export const checkIn = (code: string) => apiPost<CheckIn>('/staff/tickets/check-in', { code }, AUTH)

export type Pickup = Booking | GiftRedemption

export const isGift = (pickup: Pickup): pickup is GiftRedemption => 'giftName' in pickup

// Mã QR của vé cũng có thể bắt đầu bằng QT
const GIFT_CODE = /^QT\w{10}$/i

export const findPickup = (code: string): Promise<Pickup> =>
  GIFT_CODE.test(code) ? apiGet<GiftRedemption>('/staff/redemptions', { ...AUTH, params: { code } }) : findOrder(code)

export const deliver = (pickup: Pickup): Promise<Pickup> =>
  apiPost(`/staff/${isGift(pickup) ? 'redemptions' : 'bookings'}/${pickup.id}/delivery`, undefined, AUTH)
