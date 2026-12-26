import { useForm, useWatch } from 'react-hook-form'
import { formatTime } from '../../lib/date.ts'
import type { Movie } from '../movie/types.ts'
import { findFreeStart, openingOf, toDrafts } from './showtimeSlots.ts'
import type { Showtime } from './types.ts'

export interface DraftValues {
  movieId: string
  roomId: string
  times: string
}

interface DraftContext {
  date: string
  movies: Movie[]
  showtimes: Showtime[]
}

export type ShowtimeDrafts = ReturnType<typeof useShowtimeDrafts>

export function useShowtimeDrafts({ date, movies, showtimes }: DraftContext) {
  const form = useForm<DraftValues>({ defaultValues: { movieId: '', roomId: '', times: '' } })
  const values = useWatch({ control: form.control }) as DraftValues

  const roomDay = <T extends Pick<DraftValues, 'movieId' | 'roomId'>>(current: T) => ({
    ...current,
    date,
    duration: (movies.find(({ id }) => id === current.movieId)?.durationMinutes ?? 0) * 60_000,
    busy: showtimes
      .filter(({ roomId }) => roomId === current.roomId)
      .map(({ startsAt, endsAt }) => ({ startsAt: Date.parse(startsAt), endsAt: Date.parse(endsAt) })),
  })
  const draftsOf = (current: DraftValues) => toDrafts(roomDay(current))

  const day = roomDay(values)
  const typed = toDrafts(day)
  const drafts = typed.filter((draft) => draft.startsAt !== undefined)
  const valid = drafts.filter(({ problem }) => !problem)
  const lastEnd = day.duration > 0 && drafts.length > 0 ? Math.max(...drafts.map(({ endsAt }) => endsAt)) : null
  // undefined: thiếu phim hoặc phòng; null: hết chỗ
  const nextStart =
    day.duration > 0 && values.roomId
      ? findFreeStart({ ...day, busy: [...day.busy, ...valid], from: drafts.at(-1)?.startsAt ?? openingOf(date) })
      : undefined

  function addNextStart() {
    if (!nextStart) return
    const times = [...valid.map(({ text }) => text), formatTime(nextStart)].join(', ')
    form.setValue('times', times, { shouldValidate: true })
  }

  function pickSlot(roomId: string, from = openingOf(date)) {
    const movieId = form.getValues('movieId')
    const start = findFreeStart({ ...roomDay({ movieId, roomId }), from })
    form.clearErrors()
    form.setValue('roomId', roomId)
    form.setValue('times', start ? formatTime(start) : '')
    form.setFocus(movieId ? 'times' : 'movieId')
  }

  return { form, drafts, draftsOf, lastEnd, nextStart, addNextStart, pickSlot }
}
