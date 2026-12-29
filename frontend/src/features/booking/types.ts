import type { SeatType } from '../cinema/types.ts'

export interface ShowtimeSeat {
  seatId: string
  rowLabel: string
  seatNumber: number
  rowIndex: number
  columnIndex: number
  type: SeatType
  status: 'AVAILABLE' | 'HELD' | 'BOOKED' | 'BLOCKED'
  // null: chưa có giá vé
  price: number | null
}

export interface ShowtimeSeatMap {
  showtimeId: string
  totalRows: number
  totalColumns: number
  seats: ShowtimeSeat[]
}

export interface BookableSeat extends ShowtimeSeat {
  label: string
  available: boolean
}

export interface Ticket {
  code: string
  qrToken: string
  seatLabel: string
  price: number
  status: 'VALID' | 'USED'
}

export type CounterPayment = 'CASH' | 'BANK_TRANSFER'

export interface Booking {
  id: string
  code: string
  showtimeId: string
  cinemaId: string
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'EXPIRED'
  subtotal: number
  discountAmount: number
  totalAmount: number
  pointsEarned: number
  expiresAt: string
  confirmedAt: string | null
  createdAt: string
  productsDeliveredAt: string | null
  // null với đơn online
  paymentMethod: CounterPayment | null
  cashOwed: boolean
  staffName: string | null
  couponCode: string | null
  seats: { seatId: string; seatLabel: string; price: number }[]
  products: { productId: string; name: string; quantity: number; unitPrice: number }[]
  tickets: Ticket[]
}

export interface AdminBooking extends Pick<Booking, 'id' | 'code' | 'status' | 'totalAmount' | 'createdAt'> {
  customerName: string | null
  customerEmail: string | null
  movieTitle: string | null
  startsAt: string | null
  roomName: string | null
  cinemaName: string
}
