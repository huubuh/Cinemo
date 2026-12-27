import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { adminPatch, adminQuery } from '../../lib/adminApi.ts'
import type { Page, Params } from '../../lib/apiClient.ts'
import type { AdminReview } from './types.ts'

export const REVIEW_STATUSES: Record<AdminReview['status'], string> = { VISIBLE: 'Đang hiện', HIDDEN: 'Đã ẩn' }

export const adminReviewsQuery = (params: Params) =>
  queryOptions({ ...adminQuery<Page<AdminReview>>('/admin/reviews', params), placeholderData: keepPreviousData })

export const toggleReview = ({ id, version, status }: AdminReview) =>
  adminPatch(`/admin/reviews/${id}/status`, { status: status === 'VISIBLE' ? 'HIDDEN' : 'VISIBLE', version })
