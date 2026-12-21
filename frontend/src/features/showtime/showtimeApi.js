import { queryOptions } from '@tanstack/react-query'
import { apiGet } from '../../lib/apiClient.js'

export const showtimesQuery = (params) =>
  queryOptions({
    queryKey: ['showtimes', params],
    queryFn: ({ signal }) => apiGet('/showtimes', { params, signal }),
  })
