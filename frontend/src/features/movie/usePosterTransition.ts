import { useViewTransitionState } from 'react-router-dom'

export const POSTER_TRANSITION = { viewTransitionName: 'movie-poster' }

// Không được trùng tên trên cùng trang
export function usePosterTransition(movieId: string) {
  return useViewTransitionState(`/movies/${movieId}`) ? POSTER_TRANSITION : undefined
}
