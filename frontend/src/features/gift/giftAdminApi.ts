import type { Tone } from '../../components/StatusBadge.tsx'
import { adminPatch, adminQuery, adminSave } from '../../lib/adminApi.ts'
import type { Gift } from './types.ts'

export const giftsQuery = adminQuery<Gift[]>('/admin/gifts')

export interface GiftValues {
  name: string
  description: string
  imageUrl: string
  pointsRequired: number | ''
  stockQuantity: number | ''
  version?: number
}

export const saveGift = (id: string | undefined, values: GiftValues) => adminSave<Gift>('/admin/gifts', id, values)

export const toggleGift = ({ id, version, active }: Gift) =>
  adminPatch<Gift>(`/admin/gifts/${id}/status`, { active: !active, version })

export function giftStatus({ active, stockQuantity }: Gift): [Tone, string] {
  if (!active) return ['destructive', 'Đang tắt']
  return stockQuantity > 0 ? ['success', 'Đang đổi'] : ['muted', 'Hết quà']
}
