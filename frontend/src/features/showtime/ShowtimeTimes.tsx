import { Link, useLocation } from 'react-router-dom'
import { formatTime } from '../../lib/date.ts'
import type { ScreenType } from '../cinema/types.ts'
import { rememberSchedule } from './schedulePath.ts'
import { SCREEN_TYPES } from '../cinema/roomTypes.ts'
import type { Showtime } from './types.ts'
import { useShowtimeTransition } from './useShowtimeTransition.ts'

const SCREEN_ORDER = Object.keys(SCREEN_TYPES) as ScreenType[]

export default function ShowtimeTimes({ showtimes }: { showtimes: Showtime[] }) {
  const { pathname, search } = useLocation()
  const byScreenType = Map.groupBy(showtimes, (showtime) => showtime.screenType)
  return (
    <div className="flex flex-col gap-4">
      {SCREEN_ORDER.filter((type) => byScreenType.has(type)).map((type) => (
        <div key={type} className="grid gap-2 sm:grid-cols-[56px_minmax(0,1fr)]">
          <p className="font-semibold sm:pt-2.5">{SCREEN_TYPES[type]}</p>
          <ul className="flex flex-wrap gap-2">
            {byScreenType.get(type)?.map((showtime) => (
              <li key={showtime.id}>
                <ShowtimeLink showtime={showtime} schedule={pathname + search} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function ShowtimeLink({ showtime, schedule }: { showtime: Showtime; schedule: string }) {
  const style = useShowtimeTransition(showtime.id)
  return (
    <Link
      to={`/showtimes/${showtime.id}`}
      viewTransition
      style={style}
      onClick={() => rememberSchedule(showtime.id, schedule)}
      className="flex min-h-11 items-center gap-1.5 rounded border border-input bg-card px-3 tabular-nums transition-colors hover:border-primary hover:text-primary"
    >
      <span className="font-semibold">{formatTime(showtime.startsAt)}</span>
      <span className="text-sm text-muted-foreground">~ {formatTime(showtime.endsAt)}</span>
    </Link>
  )
}

export function ShowtimeTimesSkeleton() {
  return (
    <div className="flex flex-col gap-8" role="status" aria-label="Đang tải lịch chiếu">
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="h-28 rounded bg-muted" />
      ))}
    </div>
  )
}
