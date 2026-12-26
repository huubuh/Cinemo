import { queryOptions } from '@tanstack/react-query'
import { apiGet, type Page, type Params } from '../../lib/apiClient.ts'
import { queryClient } from '../../lib/queryClient.ts'
import type { Category, Movie } from './types.ts'

export const NOW_SHOWING = 'NOW_SHOWING'
export const UPCOMING = 'UPCOMING'
export const ENDED = 'ENDED'

export const STATUS_LABELS = { [NOW_SHOWING]: 'Đang chiếu', [UPCOMING]: 'Sắp chiếu' }

export const MAX_PAGE_SIZE = 100

export const moviesQuery = (params: Params) =>
  queryOptions({
    queryKey: ['movies', params],
    queryFn: ({ signal }) => apiGet<Page<Movie>>('/movies', { params, signal }),
  })

// API xếp ngày xa nhất trước
export const soonestMoviesQuery = (limit: number) =>
  queryOptions({
    ...moviesQuery({ status: UPCOMING, size: MAX_PAGE_SIZE }),
    select: (data) => ({
      ...data,
      content: data.content.toSorted((a, b) => a.releaseDate.localeCompare(b.releaseDate)).slice(0, limit),
    }),
  })

function findCachedList(id: string) {
  return queryClient
    .getQueryCache()
    .findAll({ queryKey: ['movies'] })
    .map(({ state }) => ({ data: state.data as Page<Movie> | undefined, updatedAt: state.dataUpdatedAt }))
    .find(({ data }) => data?.content.some((movie) => movie.id === id))
}

export const movieQuery = (id: string) =>
  queryOptions({
    initialData: () => findCachedList(id)?.data?.content.find((movie) => movie.id === id),
    initialDataUpdatedAt: () => findCachedList(id)?.updatedAt,
    queryKey: ['movie', id],
    queryFn: ({ signal }) => apiGet<Movie>(`/movies/${encodeURIComponent(id)}`, { signal }),
  })

export const categoriesQuery = queryOptions({
  queryKey: ['categories'],
  queryFn: ({ signal }) => apiGet<Category[]>('/categories', { signal }),
})
