type Instant = string | number

const TIME_ZONE = 'Asia/Ho_Chi_Minh'

// en-CA: 2026-12-24
const dateFormat = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE })
const timeFormat = new Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE })
const weekdayFormat = new Intl.DateTimeFormat('vi-VN', { weekday: 'long', timeZone: 'UTC' })

export function today() {
  return toIsoDate(Date.now())
}

export function toIsoDate(instant: Instant) {
  return dateFormat.format(new Date(instant))
}

export function addDays(isoDate: string, count: number) {
  const day = new Date(isoDate)
  day.setUTCDate(day.getUTCDate() + count)
  return day.toISOString().slice(0, 10)
}

export function daysFrom(isoDate: string, count: number) {
  return Array.from({ length: count }, (_, index) => addDays(isoDate, index))
}

export function toInstant(isoDate: string, time = '00:00') {
  return Date.parse(`${isoDate}T${time}:00+07:00`)
}

export function formatWeekday(isoDate: string) {
  return weekdayFormat.format(new Date(isoDate))
}

export function formatTime(instant: Instant) {
  return timeFormat.format(new Date(instant))
}

export function formatTimeRange({ startsAt, endsAt }: { startsAt: Instant; endsAt: Instant }) {
  return `${formatTime(startsAt)} ~ ${formatTime(endsAt)}`
}

export function formatDate(isoDate: string) {
  return isoDate.split('-').reverse().join('/')
}

export function formatDateRange(from: string, to: string | null) {
  return to ? `${formatDate(from)} – ${formatDate(to)}` : `Từ ${formatDate(from)}`
}

export function formatLongDate(isoDate: string) {
  return `${formatWeekday(isoDate)}, ${formatDate(isoDate)}`
}

export function formatInstantDate(instant: Instant) {
  return formatLongDate(toIsoDate(instant))
}

export function formatMoment(instant: Instant) {
  return `${formatTime(instant)}, ${formatInstantDate(instant)}`
}

export function formatShortMoment(instant: Instant) {
  return `${formatTime(instant)}, ${formatDate(toIsoDate(instant))}`
}

export function formatDayMonth(isoDate: string) {
  const [, month, day] = isoDate.split('-')
  return `${day}/${month}`
}
