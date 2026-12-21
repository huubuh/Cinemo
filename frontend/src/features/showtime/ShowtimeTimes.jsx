import { formatTime } from '../../lib/date.js'

const SCREEN_TYPES = [
  ['TWO_D', '2D'],
  ['THREE_D', '3D'],
  ['IMAX', 'IMAX'],
]

export default function ShowtimeTimes({ showtimes }) {
  const byScreenType = Map.groupBy(showtimes, (showtime) => showtime.screenType)
  return (
    <div className="flex flex-col gap-4">
      {SCREEN_TYPES.filter(([type]) => byScreenType.has(type)).map(([type, label]) => (
        <div key={type} className="grid gap-2 sm:grid-cols-[56px_minmax(0,1fr)]">
          <p className="font-semibold sm:pt-2.5">{label}</p>
          <ul className="flex flex-wrap gap-2">
            {byScreenType.get(type).map((showtime) => (
              <li
                key={showtime.id}
                className="flex min-h-11 items-center gap-1.5 rounded border border-border bg-card px-3 tabular-nums"
              >
                <span className="font-semibold">{formatTime(showtime.startsAt)}</span>
                <span className="text-sm text-muted-foreground">~ {formatTime(showtime.endsAt)}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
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
