export type DiscountType = 'PERCENTAGE' | 'FIXED_AMOUNT'

export interface Promotion {
  id: string
  title: string
  description: string | null
  imageUrl: string | null
  startsAt: string
  endsAt: string
  active: boolean
  version: number
}

export interface Offer {
  code: string
  discountType: DiscountType
  discountValue: number
  maxDiscountAmount: number | null
  minOrderAmount: number
  perUserLimit: number | null
  endsAt: string
}

export interface PromotionDetail extends Omit<Promotion, 'active' | 'version'> {
  coupons: Offer[]
}

export interface Coupon extends Offer {
  id: string
  promotionId: string | null
  usageLimit: number | null
  usedCount: number
  startsAt: string
  active: boolean
  version: number
}
