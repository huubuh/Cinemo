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
