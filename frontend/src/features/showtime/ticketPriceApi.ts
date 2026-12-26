import { adminDelete, adminQuery, adminSave } from '../../lib/adminApi.ts'
import type { ScreenType, SeatType } from '../cinema/types.ts'
import type { TicketPrice, Weekday } from './types.ts'

export const WEEKDAYS: Record<Weekday, string> = {
  MONDAY: 'Thứ Hai',
  TUESDAY: 'Thứ Ba',
  WEDNESDAY: 'Thứ Tư',
  THURSDAY: 'Thứ Năm',
  FRIDAY: 'Thứ Sáu',
  SATURDAY: 'Thứ Bảy',
  SUNDAY: 'Chủ Nhật',
}

// getUTCDay: 0 là Chủ Nhật
const weekdayOf = (date: string) => Object.keys(WEEKDAYS).at(new Date(date).getUTCDay() - 1)

export const isPriceApplied = ({ validFrom, validTo, dayOfWeek }: TicketPrice, date: string) =>
  validFrom <= date && (!validTo || validTo >= date) && (!dayOfWeek || dayOfWeek === weekdayOf(date))

export const ticketPricesQuery = (cinemaId: string) => adminQuery<TicketPrice[]>('/ticket-prices', { cinemaId })

export interface TicketPriceValues {
  cinemaId: string
  seatType: SeatType
  screenType: ScreenType
  dayOfWeek: Weekday | ''
  validFrom: string
  validTo: string
  price: number | ''
  version?: number
}

export const saveTicketPrice = (id: string | undefined, values: TicketPriceValues) =>
  adminSave<TicketPrice>('/ticket-prices', id, values)

export const deleteTicketPrice = ({ id, version }: TicketPrice) => adminDelete(`/ticket-prices/${id}`, { version })
