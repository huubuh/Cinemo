import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { adminPatch, adminPost, adminQuery } from '../../lib/adminApi.ts'
import type { Page, Params } from '../../lib/apiClient.ts'
import type { Role } from '../../lib/session.ts'
import type { Account } from './types.ts'

export const ROLES: Record<Role, string> = { STAFF: 'Nhân viên', CUSTOMER: 'Khách', ADMIN: 'Quản trị' }

export const accountsQuery = (params: Params) =>
  queryOptions({ ...adminQuery<Page<Account>>('/admin/accounts', params), placeholderData: keepPreviousData })

export const createStaff = (values: { fullName: string; email: string; password: string; cinemaId: string }) =>
  adminPost('/admin/accounts/staff', values)

export const changeCinema = (id: string, values: { cinemaId: string; version: number }) =>
  adminPatch<Account>(`/admin/accounts/${id}/cinema`, values)

export const toggleLock = ({ id, version, status }: Account) =>
  adminPatch<Account>(`/admin/accounts/${id}/status`, { status: status === 'LOCKED' ? 'ACTIVE' : 'LOCKED', version })
