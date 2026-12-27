export interface Refund {
  id: string
  amount: number
  status: 'PENDING' | 'SUCCESS' | 'FAILED'
}

export interface AdminRefund extends Refund {
  bookingCode: string
  customerName: string | null
  customerEmail: string | null
  transactionReference: string
  paidAt: string
  errorCode: string | null
  refundedAt: string | null
}
