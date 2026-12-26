import type { Tone } from '../../components/StatusBadge.tsx'
import { adminPatch, adminQuery, adminSave } from '../../lib/adminApi.ts'
import { type PeriodValues, toPeriod } from './period.ts'
import type { Coupon, DiscountType, Promotion } from './types.ts'

export const DISCOUNT_TYPES: Record<DiscountType, string> = { PERCENTAGE: 'Phần trăm', FIXED_AMOUNT: 'Số tiền' }

export const adminPromotionsQuery = adminQuery<Promotion[]>('/admin/promotions')

export const couponsQuery = adminQuery<Coupon[]>('/admin/coupons')

export interface PromotionValues extends PeriodValues {
  title: string
  description: string
  imageUrl: string
  version?: number
}

export interface CouponValues extends PeriodValues {
  code: string
  promotionId: string
  discountType: DiscountType
  discountValue: number | ''
  maxDiscountAmount: number | ''
  minOrderAmount: number | ''
  usageLimit: number | ''
  perUserLimit: number | ''
  version?: number
}

export const savePromotion = (id: string | undefined, values: PromotionValues) =>
  adminSave<Promotion>('/admin/promotions', id, toPeriod(values))

export const saveCoupon = (id: string | undefined, values: CouponValues) =>
  adminSave<Coupon>('/admin/coupons', id, toPeriod(values))

export const togglePromotion = ({ id, version, active }: Promotion) =>
  adminPatch<Promotion>(`/admin/promotions/${id}/status`, { active: !active, version })

export const toggleCoupon = ({ id, version, active }: Coupon) =>
  adminPatch<Coupon>(`/admin/coupons/${id}/status`, { active: !active, version })

export function promotionStatus({ active, startsAt, endsAt }: Promotion | Coupon, usedUp = false): [Tone, string] {
  const now = Date.now()
  if (!active) return ['destructive', 'Đang tắt']
  if (now >= Date.parse(endsAt)) return ['muted', 'Đã kết thúc']
  if (now < Date.parse(startsAt)) return ['muted', 'Sắp diễn ra']
  if (usedUp) return ['muted', 'Hết lượt']
  return ['success', 'Đang diễn ra']
}

export const couponStatus = (coupon: Coupon) =>
  promotionStatus(coupon, coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit)
