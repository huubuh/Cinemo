import type { CounterPayment } from '../booking/types.ts'
import type { AgeRating } from '../movie/types.ts'

// Ca đang mở, chưa cho xem tiền bán
export interface CurrentShift {
  id: string
  cinemaId: string
  startsAt: string
  openingCash: number
}

export interface Shift extends CurrentShift {
  staffName: string
  cinemaName: string
  endsAt: string | null
  soldCash: number
  refundedCash: number
  soldTransfer: number
  refundedTransfer: number
  expectedCash: number
  closingCash: number | null
  report: string | null
}

export interface ShiftRefund {
  id: string
  code: string
  totalAmount: number
  paymentMethod: CounterPayment
  confirmedAt: string
  refundedAt: string
  reason: string
}

export interface FreeSeats {
  showtimeId: string
  count: number
}

export interface CheckIn {
  code: string
  seatLabel: string
  movieTitle: string
  ageRating: AgeRating | null
  roomName: string
  startsAt: string
  endsAt: string
}
