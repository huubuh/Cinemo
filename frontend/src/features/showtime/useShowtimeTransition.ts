import { useViewTransitionState } from 'react-router-dom'

export const SHOWTIME_TRANSITION = { viewTransitionName: 'showtime' }

export function useShowtimeTransition(showtimeId: string) {
  return useViewTransitionState(`/showtimes/${showtimeId}`) ? SHOWTIME_TRANSITION : undefined
}
