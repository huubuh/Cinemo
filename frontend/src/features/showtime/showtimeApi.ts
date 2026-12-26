import { queryOptions } from '@tanstack/react-query'
import { apiGet, type Params } from '../../lib/apiClient.ts'
import { queryClient } from '../../lib/queryClient.ts'
import { SCREEN_TYPES } from '../cinema/roomTypes.ts'
import type { Showtime } from './types.ts'

// Phòng IMAX trùng tên định dạng
export const roomLabel = ({ roomName, screenType }: Pick<Showtime, 'roomName' | 'screenType'>) =>
  [...new Set([roomName, SCREEN_TYPES[screenType]])].join(', ')

export const showtimeQuery = (id: string) =>
  queryOptions({
    queryKey: ['showtime', id],
    queryFn: ({ signal }) => apiGet<Showtime>(`/showtimes/${encodeURIComponent(id)}`, { signal }),
  })

export const showtimesQuery = (params: Params) =>
  queryOptions({
    queryKey: ['showtimes', params],
    queryFn: ({ signal }) => apiGet<Showtime[]>('/showtimes', { params, signal }),
  })

// API chỉ trả từng ngày
export const nextShowDateQuery = (params: Params, days: string[], cinemaIds: string[]) =>
  queryOptions({
    queryKey: ['next-show-date', params, days, cinemaIds],
    queryFn: async () => {
      for (const date of days) {
        const showtimes = await queryClient.fetchQuery(showtimesQuery({ ...params, date }))
        if (showtimes.some((showtime) => cinemaIds.includes(showtime.cinemaId))) return date
      }
      return null
    },
  })
