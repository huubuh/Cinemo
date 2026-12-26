import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { adminPatch, adminPost, adminQuery } from '../../lib/adminApi.ts'

export const ROLES = { STAFF: 'Nhân viên', CUSTOMER: 'Khách', ADMIN: 'Quản trị' }

export const accountsQuery = (params) =>
  queryOptions({ ...adminQuery('/admin/accounts', params), placeholderData: keepPreviousData })

export const createStaff = (values) => adminPost('/admin/accounts/staff', values)

export const changeCinema = (id, values) => adminPatch(`/admin/accounts/${id}/cinema`, values)

export const toggleLock = ({ id, version, status }) =>
  adminPatch(`/admin/accounts/${id}/status`, { status: status === 'LOCKED' ? 'ACTIVE' : 'LOCKED', version })
