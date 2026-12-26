import { adminDelete, adminQuery, adminSave } from '../../lib/adminApi.ts'

export const WEEKDAYS = {
  MONDAY: 'Thứ Hai',
  TUESDAY: 'Thứ Ba',
  WEDNESDAY: 'Thứ Tư',
  THURSDAY: 'Thứ Năm',
  FRIDAY: 'Thứ Sáu',
  SATURDAY: 'Thứ Bảy',
  SUNDAY: 'Chủ Nhật',
}

// getUTCDay: 0 là Chủ Nhật
const weekdayOf = (date) => Object.keys(WEEKDAYS).at(new Date(date).getUTCDay() - 1)

export const isPriceApplied = ({ validFrom, validTo, dayOfWeek }, date) =>
  validFrom <= date && (!validTo || validTo >= date) && (!dayOfWeek || dayOfWeek === weekdayOf(date))

export const ticketPricesQuery = (cinemaId) => adminQuery('/ticket-prices', { cinemaId })

export const saveTicketPrice = (id, values) => adminSave('/ticket-prices', id, values)

export const deleteTicketPrice = ({ id, version }) => adminDelete(`/ticket-prices/${id}`, { version })
