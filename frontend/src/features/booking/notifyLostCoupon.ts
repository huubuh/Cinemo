import { toast } from 'sonner'
import type { Booking } from './types.ts'

export function notifyLostCoupon(before: Booking | null | undefined, after: Booking) {
  if (before?.couponCode && !after.couponCode) toast.info(`Đơn không còn đủ điều kiện dùng mã ${before.couponCode}`)
}
