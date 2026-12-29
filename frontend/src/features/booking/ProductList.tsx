import ProductPicker from './ProductPicker.tsx'
import type { useProductPicks } from './useProductPicks.ts'

export default function ProductList({ items, pick }: Pick<ReturnType<typeof useProductPicks>, 'items' | 'pick'>) {
  return (
    <ul>
      {items.map(({ product, max, quantity }) => (
        <ProductPicker
          key={product.id}
          product={product}
          quantity={quantity}
          max={max}
          onChange={(next) => pick(product.id, next)}
        />
      ))}
    </ul>
  )
}
