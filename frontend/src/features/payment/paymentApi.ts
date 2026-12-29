import { queryOptions } from '@tanstack/react-query'
import { apiGet, apiPost } from '../../lib/apiClient.ts'
import type { Refund } from './types.ts'

export const createVnpayUrl = (bookingId: string) =>
  apiPost<{ paymentUrl: string }>('/payments/vnpay', { bookingId }, { auth: true })

// Giữ một link suốt lúc khách đang quét
export const counterVnpayQuery = (code: string) =>
  queryOptions({
    queryKey: ['me', 'counter-vnpay', code],
    queryFn: () => apiPost<{ paymentUrl: string }>(`/staff/bookings/${code}/vnpay`, undefined, { auth: true }),
    staleTime: Infinity,
  })

const CHECK_INTERVAL = 5_000

// Nhờ server hỏi VNPAY khi IPN chưa tới
export const vnpayCheckQuery = (bookingId: string, waiting: boolean) =>
  queryOptions({
    queryKey: ['me', 'vnpay-check', bookingId],
    queryFn: async () => {
      await apiPost(`/payments/vnpay/${encodeURIComponent(bookingId)}/check`, undefined, { auth: true })
      return null
    },
    staleTime: 0,
    refetchInterval: waiting && CHECK_INTERVAL,
  })

const REFUND_POLL_INTERVAL = 30_000

// waiting: chờ VNPAY báo kết quả
export const refundsQuery = (bookingId: string, waiting = false) =>
  queryOptions({
    queryKey: ['me', 'refunds', bookingId],
    queryFn: ({ signal }) =>
      apiGet<Refund[]>('/payments/vnpay/refunds', { auth: true, params: { bookingId }, signal }),
    staleTime: 0,
    refetchInterval: ({ state: { data } }) =>
      (data?.some(({ status }) => status === 'PENDING') || (waiting && data?.length === 0)) && REFUND_POLL_INTERVAL,
  })

// Chỉ để hiển thị, server mới chốt đơn
export interface PaymentResult {
  paid?: boolean
  error?: string
}

export function readVnpayResult(searchParams: URLSearchParams): PaymentResult {
  const code = searchParams.get('vnp_ResponseCode')
  if (!code) return {}
  if (code === '00') return { paid: true }
  return { error: code === '24' ? 'Bạn đã hủy thanh toán' : 'Thanh toán không thành công' }
}
