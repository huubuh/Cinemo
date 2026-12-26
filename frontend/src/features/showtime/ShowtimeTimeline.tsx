import { cn } from 'cn'
import { EyeOffIcon } from 'lucide-react'
import type { MouseEvent } from 'react'
import { formatTime, toInstant, toIsoDate } from '../../lib/date.ts'
import { SCREEN_TYPES } from '../cinema/roomTypes.ts'
import type { Room } from '../cinema/types.ts'
import type { Movie } from '../movie/types.ts'
import { type Draft, OPENING_HOUR } from './showtimeSlots.ts'
import type { Showtime } from './types.ts'

const HOUR = 3_600_000
const CLOSING_HOUR = 24

// Qua nửa đêm thì vượt 24
function hoursOf({ startsAt, endsAt }: Showtime | Draft) {
  const dayStart = toInstant(toIsoDate(startsAt))
  return {
    start: (new Date(startsAt).getTime() - dayStart) / HOUR,
    end: (new Date(endsAt).getTime() - dayStart) / HOUR,
  }
}

interface BoardRoom extends Room {
  canAdd: boolean
  problem: string | null
}

interface ShowtimeTimelineProps {
  date: string
  rooms: BoardRoom[]
  showtimes: Showtime[]
  drafts: Draft[]
  movieOf: (id: string) => Movie | undefined
  loading: boolean
  onSelect: (showtime: Showtime) => void
  onPick: (roomId: string, from?: number) => void
}

export default function ShowtimeTimeline({
  date,
  rooms,
  showtimes,
  drafts,
  movieOf,
  loading,
  onSelect,
  onPick,
}: ShowtimeTimelineProps) {
  const dayStart = toInstant(date)
  const all = [...showtimes, ...drafts].map(hoursOf)
  const from = Math.min(OPENING_HOUR, ...all.map(({ start }) => Math.floor(start)))
  const to = Math.max(CLOSING_HOUR, ...all.map(({ end }) => Math.ceil(end)))
  const hours = Array.from({ length: to - from }, (_, index) => from + index)
  const percent = (hourCount: number) => `${(hourCount / hours.length) * 100}%`
  const place = (showtime: Showtime | Draft) => {
    const { start, end } = hoursOf(showtime)
    return { left: percent(start - from), width: percent(end - start) }
  }

  function handlePick(roomId: string, { detail, clientX, currentTarget }: MouseEvent) {
    // Bấm bằng bàn phím
    if (detail === 0) return onPick(roomId)
    const { left, width } = currentTarget.getBoundingClientRect()
    const hour = from + ((clientX - left) / width) * (CLOSING_HOUR - from)
    const quarter = Math.min(Math.round(hour * 4) / 4, CLOSING_HOUR - 0.25)
    onPick(roomId, dayStart + quarter * HOUR)
  }

  return (
    <div className={cn('overflow-x-auto', loading && 'opacity-50 transition-opacity delay-300')} aria-busy={loading}>
      <div
        className="grid grid-cols-[96px_minmax(0,1fr)] sm:grid-cols-[128px_minmax(0,1fr)]"
        style={{ minWidth: 128 + hours.length * 48 }}
      >
        <div className="sticky left-0 z-1 bg-muted" />
        <div className="flex bg-muted text-xs text-muted-foreground tabular-nums" aria-hidden="true">
          {hours.map((hour) => (
            <span key={hour} className="flex-1 py-3">
              {formatTime(dayStart + hour * HOUR)}
            </span>
          ))}
        </div>
        {rooms.map((room) => (
          <section key={room.id} className="contents" aria-label={room.name}>
            <div className="sticky left-0 z-1 flex flex-col justify-center border-t border-border bg-card pr-3 pl-3 sm:pl-4">
              <h2 className="font-sans text-base font-semibold wrap-anywhere">{room.name}</h2>
              <p className="text-sm text-muted-foreground">{SCREEN_TYPES[room.screenType]}</p>
              {room.problem && <p className="text-xs text-destructive">{room.problem}</p>}
            </div>
            <div
              className="relative h-20 border-t border-border bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px)]"
              style={{ backgroundSize: `${percent(1)} 100%` }}
            >
              {room.canAdd && (
                <button
                  type="button"
                  className="absolute inset-y-0 left-0 transition-colors hover:bg-muted/50"
                  // Sau nửa đêm là lịch hôm sau
                  style={{ right: percent(to - CLOSING_HOUR) }}
                  aria-label={`Thêm suất ở ${room.name}`}
                  title="Thêm suất"
                  onClick={(event) => handlePick(room.id, event)}
                />
              )}
              <ul>
                {showtimes
                  .filter(({ roomId }) => roomId === room.id)
                  .map((showtime) => (
                    <li key={showtime.id} className="absolute inset-y-2" style={place(showtime)}>
                      <button
                        type="button"
                        className={cn(
                          '@container size-full overflow-hidden rounded border border-input bg-muted px-1 text-left transition-colors hover:border-primary',
                          Date.parse(showtime.startsAt) <= Date.now() && 'border-border text-muted-foreground',
                        )}
                        onClick={() => onSelect(showtime)}
                      >
                        <BlockLabel movie={movieOf(showtime.movieId)} showtime={showtime} />
                      </button>
                    </li>
                  ))}
              </ul>
              {drafts
                .filter(({ roomId }) => roomId === room.id)
                .map((draft, index) => {
                  // Chưa chọn phim thì chỉ là vạch
                  const hasLength = draft.endsAt > draft.startsAt
                  return (
                    <div
                      key={index}
                      className={cn(
                        'pointer-events-none absolute inset-y-2 flex flex-col justify-center overflow-hidden rounded border bg-background',
                        draft.problem ? 'border-destructive text-destructive' : 'border-primary',
                        hasLength && '@container px-1',
                      )}
                      style={place(draft)}
                      aria-hidden="true"
                    >
                      {hasLength && <BlockLabel movie={movieOf(draft.movieId)} showtime={draft} />}
                    </div>
                  )
                })}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

function BlockLabel({ movie, showtime }: { movie?: Movie; showtime: Showtime | Draft }) {
  return (
    <>
      <span className="line-clamp-2 text-sm/tight font-semibold">
        {movie?.active === false && (
          <EyeOffIcon className="mr-1 inline size-3.5 align-[-2px] text-destructive" role="img" aria-label="Phim đang ẩn" />
        )}
        {movie?.title}
      </span>
      <span className="block text-xs whitespace-nowrap tabular-nums">
        {formatTime(showtime.startsAt)}
        <span className="@max-[72px]:hidden">–{formatTime(showtime.endsAt)}</span>
      </span>
    </>
  )
}
