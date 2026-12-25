import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { adminPatch, adminPostAll, adminQuery } from '../../lib/adminApi.js'

export const adminShowtimesQuery = (params) =>
  queryOptions({ ...adminQuery('/admin/showtimes', params), placeholderData: keepPreviousData })

export const createShowtimes = (list) => adminPostAll('/showtimes', list)

export const cancelShowtime = ({ id, version }) => adminPatch(`/showtimes/${id}/cancel`, { version })
