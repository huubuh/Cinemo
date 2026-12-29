import ShowtimeInfo, { ShowtimeInfoSkeleton } from './ShowtimeInfo.tsx'
import { useShowtimeDetails } from './useShowtimeDetails.ts'

export default function ShowtimeSummary({ id, compact }: { id: string; compact?: boolean }) {
  const { showtime, movie, cinema } = useShowtimeDetails(id)
  if (!showtime) return <ShowtimeInfoSkeleton compact={compact} />
  return <ShowtimeInfo showtime={showtime} movie={movie} cinema={cinema} compact={compact} />
}
