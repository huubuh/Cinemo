import { queryOptions } from '@tanstack/react-query'
import { apiGet } from '../../lib/apiClient.js'
import { queryClient } from '../../lib/queryClient.js'

export const NOW_SHOWING = 'NOW_SHOWING'
export const UPCOMING = 'UPCOMING'
export const ENDED = 'ENDED'

export const STATUS_LABELS = { [NOW_SHOWING]: 'Đang chiếu', [UPCOMING]: 'Sắp chiếu' }

export const MAX_PAGE_SIZE = 100

export const moviesQuery = (params) =>
  queryOptions({
    queryKey: ['movies', params],
    queryFn: ({ signal }) => apiGet('/movies', { params, signal }),
  })

// API xếp ngày xa nhất trước
export const soonestMoviesQuery = (limit) =>
  queryOptions({
    ...moviesQuery({ status: UPCOMING, size: MAX_PAGE_SIZE }),
    select: (data) => ({
      ...data,
      content: data.content.toSorted((a, b) => a.releaseDate.localeCompare(b.releaseDate)).slice(0, limit),
    }),
  })

function findCachedList(id) {
  return queryClient
    .getQueryCache()
    .findAll({ queryKey: ['movies'] })
    .find((query) => query.state.data?.content.some((movie) => movie.id === id))
}

export const movieQuery = (id) =>
  queryOptions({
    initialData: () => findCachedList(id)?.state.data.content.find((movie) => movie.id === id),
    initialDataUpdatedAt: () => findCachedList(id)?.state.dataUpdatedAt,
    queryKey: ['movie', id],
    queryFn: ({ signal }) => apiGet(`/movies/${encodeURIComponent(id)}`, { signal }),
  })

export const categoriesQuery = queryOptions({
  queryKey: ['categories'],
  queryFn: ({ signal }) => apiGet('/categories', { signal }),
})
