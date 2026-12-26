import { toIsoDate } from '../../lib/date.ts'

export const SCHEDULE_ID = 'lich-chieu'

const storageKey = (showtimeId) => `cinemo-schedule-${showtimeId}`

// Để quay lại đúng trang và bộ lọc
export const rememberSchedule = (showtimeId, path) => sessionStorage.setItem(storageKey(showtimeId), path)

export function schedulePath({ id, movieId, startsAt }) {
  const path = sessionStorage.getItem(storageKey(id)) ?? `/movies/${movieId}?date=${toIsoDate(startsAt)}`
  return `${path}#${SCHEDULE_ID}`
}
