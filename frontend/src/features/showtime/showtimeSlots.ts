import { addDays, formatTime, formatTimeRange, toInstant } from '../../lib/date.ts'

interface Slot {
  startsAt: number
  endsAt: number
}

export interface Draft extends Slot {
  text: string
  movieId: string
  roomId: string
  problem?: string | null
}

interface InvalidDraft {
  text: string
  startsAt?: undefined
  problem: string
}

export interface RoomDay {
  date: string
  duration: number
  busy: Slot[]
}

interface DraftRequest extends RoomDay {
  movieId: string
  roomId: string
  times: string
}

const MINUTE = 60_000
const STEP = 5 * MINUTE
// Khớp CLEANING_TIME ở backend
const CLEANING = 15 * MINUTE

export const OPENING_HOUR = 8

export const openingOf = (date: string) => toInstant(date) + OPENING_HOUR * 60 * MINUTE

// 9:30, 0930, 9h30; ba chữ số là đang gõ dở
const TIME_PATTERN = /^(?!\d{3}$)([01]?\d|2[0-3])[:h]?([0-5]\d)$/

function parseTime(date: string, text: string) {
  const match = TIME_PATTERN.exec(text)
  return match && toInstant(date, `${match[1].padStart(2, '0')}:${match[2]}`)
}

const roundUp = (instant: number) => Math.ceil(instant / STEP) * STEP

const overlaps = (a: Slot, b: Slot, gap = 0) => a.startsAt < b.endsAt + gap && a.endsAt > b.startsAt - gap

function findProblem(draft: Slot, taken: Slot[]) {
  const time = formatTime(draft.startsAt)
  if (draft.startsAt <= Date.now()) return `${time} đã qua`
  const clash = taken.find((slot) => overlaps(slot, draft, CLEANING))
  if (!clash) return null
  return overlaps(clash, draft)
    ? `${time} trùng suất ${formatTimeRange(clash)}`
    : `${time} quá sát suất ${formatTimeRange(clash)}, cần ${CLEANING / MINUTE} phút dọn phòng`
}

export function toDrafts({ date, movieId, roomId, times, duration, busy }: DraftRequest) {
  const taken = [...busy]
  return times
    .split(/[\s,;]+/)
    .filter(Boolean)
    .map((text): Draft | InvalidDraft => {
      const startsAt = parseTime(date, text)
      if (!startsAt) return { text, problem: `${text} chưa đúng dạng 19:30` }
      const draft = { text, movieId, roomId, startsAt, endsAt: startsAt + duration }
      const problem = findProblem(draft, taken)
      if (!problem) taken.push(draft)
      return { ...draft, problem }
    })
}

export function findFreeStart({ date, duration, busy, from }: RoomDay & { from: number }) {
  let startsAt = roundUp(Math.max(from, Date.now()))
  for (const slot of busy.toSorted((a, b) => a.startsAt - b.startsAt)) {
    if (overlaps(slot, { startsAt, endsAt: startsAt + duration }, CLEANING)) startsAt = roundUp(slot.endsAt + CLEANING)
  }
  return startsAt < toInstant(addDays(date, 1)) ? startsAt : null
}
