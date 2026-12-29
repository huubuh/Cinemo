import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { adminQuery } from '../../lib/adminApi.ts'
import type { Page, Params } from '../../lib/apiClient.ts'
import type { Shift, ShiftRefund } from './types.ts'

export const adminShiftsQuery = (params: Params) =>
  queryOptions({
    ...adminQuery<Page<Shift>>('/admin/shifts', params),
    placeholderData: keepPreviousData,
    staleTime: 0,
  })

export const shiftRefundsQuery = (shiftId: string) =>
  queryOptions({ ...adminQuery<ShiftRefund[]>(`/admin/shifts/${shiftId}/refunds`), staleTime: 0 })
