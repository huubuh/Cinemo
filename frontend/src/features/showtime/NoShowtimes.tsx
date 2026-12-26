import { useQuery } from '@tanstack/react-query'
import { Button } from '../../components/ui/button.tsx'
import type { Params } from '../../lib/apiClient.ts'
import { formatDayMonth, formatWeekday } from '../../lib/date.ts'
import { nextShowDateQuery } from './showtimeApi.ts'

interface NoShowtimesProps {
  params: Params
  cinemaIds: string[]
  city?: string
  days: string[]
  date: string
  onPickDate: (date: string) => void
}

export default function NoShowtimes({ params, cinemaIds, city, days, date, onPickDate }: NoShowtimesProps) {
  const laterDays = days.filter((day) => day > date)
  const { data: nextDate } = useQuery(nextShowDateQuery(params, laterDays, cinemaIds))
  return (
    <div className="flex flex-col items-start gap-4">
      <p>
        Chưa có suất ngày {formatDayMonth(date)}
        {city && ` tại ${city}`}
      </p>
      {nextDate && (
        <Button type="button" variant="outline" onClick={() => onPickDate(nextDate)}>
          Xem suất {formatWeekday(nextDate)}, {formatDayMonth(nextDate)}
        </Button>
      )}
    </div>
  )
}
