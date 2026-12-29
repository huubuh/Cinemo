import { useState } from 'react'
import type { SaleProduct } from '../cinema/types.ts'

const MAX_QUANTITY = 10

// held: phần đơn đang giữ, đã trừ khỏi tồn kho
export function useProductPicks(products: SaleProduct[], held: Record<string, number> = {}) {
  const [quantities, setQuantities] = useState(held)
  const items = products.map((product) => {
    const max = Math.min(MAX_QUANTITY, product.stockQuantity + (held[product.id] ?? 0))
    return { product, max, quantity: Math.min(quantities[product.id] ?? 0, max) }
  })
  const chosen = items.filter(({ quantity }) => quantity > 0)
  return {
    items,
    chosen,
    total: chosen.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0),
    picked: Object.fromEntries(chosen.map(({ product, quantity }) => [product.id, quantity])),
    pick: (id: string, quantity: number) => setQuantities({ ...quantities, [id]: quantity }),
  }
}
