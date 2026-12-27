import { queryOptions } from '@tanstack/react-query'
import { apiGet, apiPost } from '../../lib/apiClient.ts'
import { queryClient } from '../../lib/queryClient.ts'
import type { Gift, GiftRedemption } from './types.ts'

export const REDEMPTION_STATUSES: Record<GiftRedemption['status'], string> = {
  PENDING: 'Chờ nhận',
  FULFILLED: 'Đã nhận',
  CANCELLED: 'Đã hủy',
}

export const activeGiftsQuery = queryOptions({
  queryKey: ['gifts'],
  queryFn: ({ signal }) => apiGet<Gift[]>('/gifts', { signal }),
})

export const redemptionsQuery = queryOptions({
  queryKey: ['me', 'redemptions'],
  queryFn: ({ signal }) => apiGet<GiftRedemption[]>('/gifts/redemptions/me', { auth: true, signal }),
})

export const redeemGift = (id: string) =>
  apiPost<GiftRedemption>(`/gifts/${id}/redemptions`, undefined, { auth: true }).finally(() => {
    queryClient.invalidateQueries(activeGiftsQuery)
    queryClient.invalidateQueries({ queryKey: ['me'] })
  })
