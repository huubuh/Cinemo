import type { ScreenType, SeatType } from '../cinema/types.ts'

export type Weekday = 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'

export interface Showtime {
  id: string
  movieId: string
  roomId: string
  roomName: string
  cinemaId: string
  screenType: ScreenType
  startsAt: string
  endsAt: string
  status: 'SCHEDULED' | 'CANCELLED'
  version: number
}

export interface TicketPrice {
  id: string
  cinemaId: string
  seatType: SeatType
  screenType: ScreenType
  dayOfWeek: Weekday | null
  validFrom: string
  validTo: string | null
  price: number
  version: number
}
