import { apiPost } from '../../lib/apiClient.ts'

export const createVnpayUrl = (bookingId: string) =>
  apiPost<{ paymentUrl: string }>('/payments/vnpay', { bookingId }, { auth: true })

// Chỉ để hiển thị, IPN mới chốt đơn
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
