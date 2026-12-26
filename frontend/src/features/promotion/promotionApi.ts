import { queryOptions } from '@tanstack/react-query'
import { apiGet } from '../../lib/apiClient.ts'
import { formatMoney } from '../../lib/format.ts'
import type { Offer, Promotion, PromotionDetail } from './types.ts'

export const promotionsQuery = queryOptions({
  queryKey: ['promotions'],
  queryFn: ({ signal }) => apiGet<Promotion[]>('/promotions', { signal }),
})

export const promotionQuery = (id: string) =>
  queryOptions({
    queryKey: ['promotion', id],
    queryFn: ({ signal }) => apiGet<PromotionDetail>(`/promotions/${encodeURIComponent(id)}`, { signal }),
  })

export function formatDiscount({ discountType, discountValue, maxDiscountAmount }: Offer) {
  if (discountType === 'FIXED_AMOUNT') return `Giảm ${formatMoney(discountValue)}`
  const limit = maxDiscountAmount ? `, tối đa ${formatMoney(maxDiscountAmount)}` : ''
  return `Giảm ${discountValue}%${limit}`
}

export const formatMinOrder = ({ minOrderAmount }: Offer) =>
  minOrderAmount > 0 ? `Đơn từ ${formatMoney(minOrderAmount)}` : ''
