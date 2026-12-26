import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import type { Tone } from '../../components/StatusBadge.tsx'
import { adminQuery } from '../../lib/adminApi.ts'
import type { Page, Params } from '../../lib/apiClient.ts'
import type { AdminBooking, Booking } from './types.ts'

export const STATUS_TONES: Record<Booking['status'], Tone> = {
  PENDING: 'muted',
  CONFIRMED: 'success',
  CANCELLED: 'destructive',
  EXPIRED: 'muted',
}

export const adminBookingsQuery = (params: Params) =>
  queryOptions({
    ...adminQuery<Page<AdminBooking>>('/admin/bookings', params),
    placeholderData: keepPreviousData,
    staleTime: 0,
  })

export const adminBookingQuery = (id: string) =>
  queryOptions({ ...adminQuery<Booking>(`/admin/bookings/${id}`), staleTime: 0 })
