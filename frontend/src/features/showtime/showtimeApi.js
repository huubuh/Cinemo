import { queryOptions } from '@tanstack/react-query'
import { apiGet } from '../../lib/apiClient.js'
import { queryClient } from '../../lib/queryClient.js'

export const SCREEN_TYPES = { TWO_D: '2D', THREE_D: '3D', IMAX: 'IMAX' }

// Phòng IMAX trùng tên định dạng
export const roomLabel = ({ roomName, screenType }) => [...new Set([roomName, SCREEN_TYPES[screenType]])].join(', ')

export const showtimeQuery = (id) =>
  queryOptions({
    queryKey: ['showtime', id],
    queryFn: ({ signal }) => apiGet(`/showtimes/${encodeURIComponent(id)}`, { signal }),
  })

export const showtimesQuery = (params) =>
  queryOptions({
    queryKey: ['showtimes', params],
    queryFn: ({ signal }) => apiGet('/showtimes', { params, signal }),
  })

// API chỉ trả từng ngày
export const nextShowDateQuery = (params, days, cinemaIds) =>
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
