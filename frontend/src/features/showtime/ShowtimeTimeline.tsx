import { cn } from 'cn'
import { EyeOffIcon } from 'lucide-react'
import { formatTime, toInstant, toIsoDate } from '../../lib/date.ts'
import { SCREEN_TYPES } from '../cinema/roomTypes.ts'
import { OPENING_HOUR } from './showtimeSlots.ts'

const HOUR = 3_600_000
const CLOSING_HOUR = 24

// Qua nửa đêm thì vượt 24
function hoursOf({ startsAt, endsAt }) {
  const dayStart = toInstant(toIsoDate(startsAt))
  return { start: (new Date(startsAt) - dayStart) / HOUR, end: (new Date(endsAt) - dayStart) / HOUR }
}

export default function ShowtimeTimeline({ date, rooms, showtimes, drafts, movieOf, loading, onSelect, onPick }) {
  const dayStart = toInstant(date)
  const all = [...showtimes, ...drafts].map(hoursOf)
  const from = Math.min(OPENING_HOUR, ...all.map(({ start }) => Math.floor(start)))
  const to = Math.max(CLOSING_HOUR, ...all.map(({ end }) => Math.ceil(end)))
  const hours = Array.from({ length: to - from }, (_, index) => from + index)
  const percent = (hourCount) => `${(hourCount / hours.length) * 100}%`
  const place = (showtime) => {
    const { start, end } = hoursOf(showtime)
    return { left: percent(start - from), width: percent(end - start) }
  }

  function handlePick(roomId, { detail, clientX, currentTarget }) {
    // Bấm bằng bàn phím
    if (detail === 0) return onPick(roomId)
    const { left, width } = currentTarget.getBoundingClientRect()
    const hour = from + ((clientX - left) / width) * (CLOSING_HOUR - from)
    const quarter = Math.min(Math.round(hour * 4) / 4, CLOSING_HOUR - 0.25)
    onPick(roomId, dayStart + quarter * HOUR)
  }

  return (
    <div className={cn('overflow-x-auto pb-2', loading && 'opacity-50 transition-opacity delay-300')} aria-busy={loading}>
      <div
        className="grid grid-cols-[96px_minmax(0,1fr)] sm:grid-cols-[128px_minmax(0,1fr)]"
        style={{ minWidth: 128 + hours.length * 48 }}
      >
        <div className="sticky left-0 z-1 bg-background" />
        <div className="flex text-xs text-muted-foreground tabular-nums" aria-hidden="true">
          {hours.map((hour) => (
            <span key={hour} className="flex-1 pb-2">
              {formatTime(dayStart + hour * HOUR)}
            </span>
          ))}
        </div>
        {rooms.map((room) => (
          <section key={room.id} className="contents" aria-label={room.name}>
            <div className="sticky left-0 z-1 flex flex-col justify-center border-t border-border bg-background pr-3">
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

function BlockLabel({ movie, showtime }) {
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
