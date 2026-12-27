import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import type { Tone } from '../../components/StatusBadge.tsx'
import { adminPost, adminQuery } from '../../lib/adminApi.ts'
import type { Page, Params } from '../../lib/apiClient.ts'
import type { AdminRefund } from './types.ts'

export const REFUND_STATUSES: Record<AdminRefund['status'], string> = {
  PENDING: 'Chờ gửi',
  SUCCESS: 'Đã gửi hoàn',
  FAILED: 'Bị từ chối',
}

export const REFUND_TONES: Record<AdminRefund['status'], Tone> = {
  PENDING: 'muted',
  SUCCESS: 'success',
  FAILED: 'destructive',
}

export const adminRefundsQuery = (params: Params) =>
  queryOptions({
    ...adminQuery<Page<AdminRefund>>('/admin/refunds', params),
    placeholderData: keepPreviousData,
    staleTime: 0,
  })

export const retryRefund = (id: string) => adminPost(`/admin/refunds/${id}/retry`, {})
