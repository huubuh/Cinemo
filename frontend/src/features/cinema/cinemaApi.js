import { queryOptions } from '@tanstack/react-query'
import { apiGet } from '../../lib/apiClient.js'
import { queryClient } from '../../lib/queryClient.js'

export const cinemasQuery = queryOptions({
  queryKey: ['cinemas'],
  queryFn: ({ signal }) => apiGet('/cinemas', { signal }),
})

export const cinemaQuery = (id) =>
  queryOptions({
    initialData: () => queryClient.getQueryData(cinemasQuery.queryKey)?.find((cinema) => cinema.id === id),
    initialDataUpdatedAt: () => queryClient.getQueryState(cinemasQuery.queryKey)?.dataUpdatedAt,
    queryKey: ['cinema', id],
    queryFn: ({ signal }) => apiGet(`/cinemas/${encodeURIComponent(id)}`, { signal }),
  })
