import { addDays, formatDate, formatDateRange, toInstant, today, toIsoDate } from '../../lib/date.ts'

interface Period {
  startsAt: string
  endsAt: string
}

export interface PeriodValues {
  startDate: string
  endDate: string
}

// endsAt: 0 giờ hôm sau
const lastDay = (endsAt: string) => toIsoDate(Date.parse(endsAt) - 1)

export const formatLastDay = (endsAt: string) => formatDate(lastDay(endsAt))

export const formatPeriod = ({ startsAt, endsAt }: Period) => formatDateRange(toIsoDate(startsAt), lastDay(endsAt))

export const toPeriodValues = ({ startsAt, endsAt }: Partial<Period>): PeriodValues => ({
  startDate: startsAt ? toIsoDate(startsAt) : today(),
  endDate: endsAt ? lastDay(endsAt) : '',
})

export const START_DATE_RULES = { required: 'Chọn ngày bắt đầu', deps: 'endDate' } as const

export const END_DATE_RULES = {
  required: 'Chọn ngày kết thúc',
  validate: (value: string, { startDate }: PeriodValues) => value >= startDate || 'Phải từ ngày bắt đầu trở đi',
}

export const toPeriod = <T extends PeriodValues>({ startDate, endDate, ...values }: T) => ({
  ...values,
  startsAt: new Date(toInstant(startDate)).toISOString(),
  endsAt: new Date(toInstant(addDays(endDate, 1))).toISOString(),
})
