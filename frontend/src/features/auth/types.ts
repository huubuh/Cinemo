export type Role = 'CUSTOMER' | 'ADMIN' | 'STAFF'

export interface User {
  id: string
  email: string
  fullName: string
  phone: string | null
  role: Role
  loyaltyPoints: number
  hasPassword: boolean
}

export interface Account {
  id: string
  email: string
  fullName: string
  role: Role
  status: 'ACTIVE' | 'LOCKED'
  cinemaId: string | null
  version: number
}

// Mang theo khi chuyển giữa các trang đăng nhập
export interface AuthState {
  from?: string
  purpose?: string
  fullName?: string
  email?: string
  sentAt?: number
}

export interface OtpValues {
  otp: string
  newPassword: string
}
