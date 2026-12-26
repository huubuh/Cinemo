import { toIsoDate } from '../../lib/date.ts'
import type { Showtime } from './types.ts'

export const SCHEDULE_ID = 'lich-chieu'

const storageKey = (showtimeId: string) => `cinemo-schedule-${showtimeId}`

// Để quay lại đúng trang và bộ lọc
export const rememberSchedule = (showtimeId: string, path: string) =>
  sessionStorage.setItem(storageKey(showtimeId), path)

export function schedulePath({ id, movieId, startsAt }: Showtime) {
  const path = sessionStorage.getItem(storageKey(id)) ?? `/movies/${movieId}?date=${toIsoDate(startsAt)}`
  return `${path}#${SCHEDULE_ID}`
}
