import { MinusIcon, PlusIcon } from 'lucide-react'
import IconButton from '../../components/IconButton.tsx'
import ImageFrame from '../../components/ImageFrame.tsx'
import { formatMoney } from '../../lib/format.ts'
import type { SaleProduct } from '../cinema/types.ts'

interface ProductPickerProps {
  product: SaleProduct
  quantity: number
  max: number
  onChange: (quantity: number) => void
}

export default function ProductPicker({ product, quantity, max, onChange }: ProductPickerProps) {
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border py-4">
      <ImageFrame title="" url={product.imageUrl} className="size-16 shrink-0 object-contain" />
      <div className="min-w-36 flex-1">
        <p className="font-semibold wrap-anywhere">{product.name}</p>
        {product.description && <p className="text-sm text-muted-foreground">{product.description}</p>}
        <p className="tabular-nums">{formatMoney(product.price)}</p>
      </div>
      {max === 0 ? (
        <p className="ml-auto text-muted-foreground">Hết hàng</p>
      ) : (
        <div className="ml-auto flex items-center">
          <IconButton
            icon={MinusIcon}
            label={`Bớt ${product.name}`}
            variant="outline"
            disabled={quantity === 0}
            onClick={() => onChange(quantity - 1)}
          />
          <span className="w-11 text-center text-lg font-semibold tabular-nums" aria-live="polite">
            {quantity}
          </span>
          <IconButton
            icon={PlusIcon}
            label={`Thêm ${product.name}`}
            variant="outline"
            disabled={quantity >= max}
            onClick={() => onChange(quantity + 1)}
          />
        </div>
      )}
    </li>
  )
}
