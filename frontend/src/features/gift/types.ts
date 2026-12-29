export interface Gift {
  id: string
  name: string
  description: string | null
  imageUrl: string | null
  pointsRequired: number
  stockQuantity: number
  active: boolean
  version: number
}

export interface GiftRedemption {
  id: string
  code: string
  giftName: string
  giftImageUrl: string | null
  pointsSpent: number
  status: 'PENDING' | 'FULFILLED' | 'CANCELLED'
  createdAt: string
}
