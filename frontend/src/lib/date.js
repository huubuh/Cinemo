const TIME_ZONE = 'Asia/Ho_Chi_Minh'

// en-CA: 2026-12-24
const dateFormat = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE })
const timeFormat = new Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE })
const weekdayFormat = new Intl.DateTimeFormat('vi-VN', { weekday: 'long', timeZone: 'UTC' })

export function today() {
  return toIsoDate(Date.now())
}

export function toIsoDate(instant) {
  return dateFormat.format(new Date(instant))
}

export function daysFrom(isoDate, count) {
  return Array.from({ length: count }, (_, index) => {
    const day = new Date(isoDate)
    day.setUTCDate(day.getUTCDate() + index)
    return day.toISOString().slice(0, 10)
  })
}

export function formatWeekday(isoDate) {
  return weekdayFormat.format(new Date(isoDate))
}

export function formatTime(instant) {
  return timeFormat.format(new Date(instant))
}

export function formatDate(isoDate) {
  return isoDate.split('-').reverse().join('/')
}

export function formatInstantDate(instant) {
  const isoDate = toIsoDate(instant)
  return `${formatWeekday(isoDate)}, ${formatDate(isoDate)}`
}

export function formatDayMonth(isoDate) {
  const [, month, day] = isoDate.split('-')
  return `${day}/${month}`
}
