import { formatDayMonth, formatTime, formatWeekday, toIsoDate } from '../../lib/date.js'
import AgeBadge from '../movie/AgeBadge.jsx'
import { roomLabel } from './showtimeApi.js'
import { SHOWTIME_TRANSITION } from './useShowtimeTransition.js'

export default function ShowtimeFacts({ showtime, movie, cinema }) {
  const date = toIsoDate(showtime.startsAt)
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4 xl:flex-col xl:items-start xl:gap-y-6">
      <p className="flex flex-col items-center rounded border border-border px-4 py-2">
        <span className="font-display text-[2.5rem]/[1.2] font-bold tabular-nums">{formatDayMonth(date)}</span>
        <span className="text-sm">{formatWeekday(date)}</span>
      </p>
      <p className="tabular-nums" style={SHOWTIME_TRANSITION}>
        <span className="text-2xl font-semibold">{formatTime(showtime.startsAt)}</span>
        <span className="text-muted-foreground"> ~ {formatTime(showtime.endsAt)}</span>
      </p>
      <div>
        <p className="font-semibold">{cinema?.name}</p>
        <p className="text-muted-foreground">{roomLabel(showtime)}</p>
      </div>
      <AgeBadge rating={movie?.ageRating} showDescription={movie?.ageRating === 'T18'} />
    </div>
  )
}
