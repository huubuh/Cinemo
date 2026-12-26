import { CirclePauseIcon, CirclePlayIcon } from 'lucide-react'
import ActionButton from '../../components/ActionButton.tsx'
import ImageFrame from '../../components/ImageFrame.tsx'
import StatusBadge from '../../components/StatusBadge.tsx'
import { TableActionsCell, TableCell, TableRow, TableRowAction } from '../../components/ui/table.tsx'
import { formatMoney } from '../../lib/format.ts'
import { PRODUCT_TYPES, saleStatus, toggleProduct } from './productAdminApi.ts'
import type { Product } from './types.ts'

export default function ProductRow({ product, onEdit }: { product: Product; onEdit: () => void }) {
  return (
    <TableRow>
      <TableCell className="wrap-anywhere">
        <div className="flex items-center gap-4">
          <ImageFrame title="" url={product.imageUrl} className="size-14 shrink-0 object-contain" />
          <div>
            <TableRowAction onClick={onEdit}>{product.name}</TableRowAction>
            <p className="line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
          </div>
        </div>
      </TableCell>
      <TableCell className="whitespace-nowrap">{PRODUCT_TYPES[product.type]}</TableCell>
      <TableCell className="whitespace-nowrap tabular-nums lg:text-right">{formatMoney(product.price)}</TableCell>
      <TableCell>
        <StatusBadge tone={product.active ? 'success' : 'destructive'}>{saleStatus(product.active)}</StatusBadge>
      </TableCell>
      <TableActionsCell>
        <ActionButton
          icon={product.active ? CirclePauseIcon : CirclePlayIcon}
          label={product.active ? 'Ngừng bán' : 'Bán lại'}
          action={() => toggleProduct(product)}
        />
      </TableActionsCell>
    </TableRow>
  )
}
