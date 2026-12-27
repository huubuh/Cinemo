import type { Page } from '../../lib/apiClient.ts'

export interface Review {
  id: string
  authorName: string
  rating: number
  comment: string | null
  createdAt: string
}

export type MyReview = Pick<Review, 'rating' | 'comment'>

export interface MovieReviews {
  averageRating: number | null
  reviews: Page<Review>
}

export interface AdminReview extends Review {
  movieTitle: string
  authorEmail: string
  status: 'VISIBLE' | 'HIDDEN'
  version: number
}
