import { formatMoney } from '../../lib/format.ts'
import type { Booking, CounterPayment } from '../booking/types.ts'

export const PAYMENT_LABELS: Record<CounterPayment, string> = { CASH: 'Tiền mặt', BANK_TRANSFER: 'VNPAY' }

export const payBackText = ({ paymentMethod, totalAmount }: Booking) =>
  paymentMethod === 'BANK_TRANSFER'
    ? `VNPAY hoàn khách ${formatMoney(totalAmount)}`
    : `Trả khách ${formatMoney(totalAmount)} tiền mặt`
