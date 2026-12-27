import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { apiGet, apiPut } from '../../lib/apiClient.ts'
import { queryClient } from '../../lib/queryClient.ts'
import type { MovieReviews, MyReview } from './types.ts'

export const reviewsQuery = (movieId: string, page: number) =>
  queryOptions({
    queryKey: ['reviews', movieId, page],
    queryFn: ({ signal }) => apiGet<MovieReviews>(`/movies/${movieId}/reviews`, { params: { page }, signal }),
    placeholderData: keepPreviousData,
  })

// Chưa đánh giá thì API không trả result
export const myReviewQuery = (movieId: string) =>
  queryOptions({
    queryKey: ['me', 'review', movieId],
    queryFn: async ({ signal }) =>
      (await apiGet<MyReview | undefined>(`/movies/${movieId}/reviews/me`, { auth: true, signal })) ?? null,
  })

export const watchedQuery = (movieId: string) =>
  queryOptions({
    queryKey: ['me', 'watched', movieId],
    queryFn: ({ signal }) => apiGet<boolean>('/bookings/me/watched', { auth: true, params: { movieId }, signal }),
  })

export interface ReviewValues {
  rating: number
  comment: string
}

export async function saveReview(movieId: string, values: ReviewValues) {
  await apiPut(`/movies/${movieId}/reviews/me`, values, { auth: true })
  queryClient.invalidateQueries({ queryKey: ['reviews', movieId] })
  queryClient.invalidateQueries(myReviewQuery(movieId))
}
