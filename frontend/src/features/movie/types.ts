export type MovieStatus = 'NOW_SHOWING' | 'UPCOMING' | 'ENDED'

export type AgeRating = 'P' | 'K' | 'T13' | 'T16' | 'T18'

export interface Category {
  id: string
  name: string
  description: string | null
}

export interface Movie {
  id: string
  title: string
  description: string | null
  durationMinutes: number
  releaseDate: string
  endDate: string | null
  director: string | null
  castNames: string | null
  language: string | null
  ageRating: AgeRating | null
  posterUrl: string | null
  trailerUrl: string | null
  categories: Category[]
  status: MovieStatus
  active: boolean
  version: number
}

export interface MovieValues {
  title: string
  description: string
  durationMinutes: number | ''
  releaseDate: string
  endDate: string
  director: string
  castNames: string
  language: string
  ageRating: AgeRating | ''
  posterUrl: string
  trailerUrl: string
  categoryIds: string[]
  version?: number
}
