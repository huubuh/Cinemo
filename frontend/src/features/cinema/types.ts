export type ScreenType = 'TWO_D' | 'THREE_D' | 'IMAX'

export type SeatType = 'STANDARD' | 'VIP' | 'COUPLE'

export type SeatStatus = 'AVAILABLE' | 'MAINTENANCE' | 'DISABLED'

export type RoomStatus = 'AVAILABLE' | 'CLEANING' | 'MAINTENANCE' | 'CLOSED'

export type ProductType = 'POPCORN' | 'DRINK' | 'COMBO' | 'OTHER'

export interface Cinema {
  id: string
  name: string
  address: string
  city: string
  phone: string | null
  active: boolean
  version: number
}

export interface Room {
  id: string
  cinemaId: string
  name: string
  screenType: ScreenType
  totalRows: number
  totalColumns: number
  status: RoomStatus
  version: number
}

export interface LayoutSeat {
  rowIndex: number
  columnIndex: number
  type: SeatType
  status: SeatStatus
}

export interface RoomLayout {
  roomId: string
  totalRows: number
  totalColumns: number
  seats: LayoutSeat[]
  version: number
}

export interface Product {
  id: string
  name: string
  description: string | null
  type: ProductType
  price: number
  imageUrl: string | null
  active: boolean
  version: number
}

export interface SaleProduct extends Omit<Product, 'active' | 'version'> {
  stockQuantity: number
}

export interface Stock {
  productId: string
  stockQuantity: number
  active: boolean
  version: number
}
