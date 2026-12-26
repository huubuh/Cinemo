import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { adminPatch, adminPostAll, adminQuery } from '../../lib/adminApi.ts'
import type { Params } from '../../lib/apiClient.ts'
import type { Showtime } from './types.ts'

export const adminShowtimesQuery = (params: Params) =>
  queryOptions({ ...adminQuery<Showtime[]>('/admin/showtimes', params), placeholderData: keepPreviousData })

export const createShowtimes = (list: Pick<Showtime, 'movieId' | 'roomId' | 'startsAt'>[]) =>
  adminPostAll<Showtime>('/showtimes', list)

export const cancelShowtime = ({ id, version }: Showtime) => adminPatch(`/showtimes/${id}/cancel`, { version })
