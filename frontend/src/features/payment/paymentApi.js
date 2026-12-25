import { apiPost } from '../../lib/apiClient.js'

export const createVnpayUrl = (bookingId) => apiPost('/payments/vnpay', { bookingId }, { auth: true })

// Chỉ để hiển thị, IPN mới chốt đơn
export function readVnpayResult(searchParams) {
  const code = searchParams.get('vnp_ResponseCode')
  if (!code) return {}
  if (code === '00') return { paid: true }
  return { error: code === '24' ? 'Bạn đã hủy thanh toán' : 'Thanh toán không thành công' }
}
