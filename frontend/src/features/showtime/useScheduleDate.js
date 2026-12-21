import { daysFrom, today } from '../../lib/date.js'
import { useUrlParam } from '../../lib/useUrlParam.js'

const DAY_COUNT = 7

export function useScheduleDate(firstDay = today(), lastDay) {
  const days = daysFrom(firstDay, DAY_COUNT).filter((day) => !lastDay || day <= lastDay)
  const [date = days[0], setDate] = useUrlParam('date', days)
  return { days, date, setDate }
}
