import StatusBadge from '../../components/StatusBadge.tsx'
import type { Tone } from '../../components/StatusBadge.tsx'
import { TableCell, TableRow, TableRowAction } from '../../components/ui/table.tsx'
import { SALE_STATUSES } from './productAdminApi.ts'
import type { Product, Stock } from './types.ts'

function stockStatus(stock?: Stock): [Tone, string] {
  if (!stock) return ['muted', 'Chưa nhập kho']
  if (!stock.active) return ['destructive', SALE_STATUSES.false]
  if (stock.stockQuantity === 0) return ['destructive', 'Hết hàng']
  return ['success', SALE_STATUSES.true]
}

interface StockRowProps {
  product: Product
  stock?: Stock
  onEdit: () => void
}

export default function StockRow({ product, stock, onEdit }: StockRowProps) {
  const [tone, status] = stockStatus(stock)

  return (
    <TableRow>
      <TableCell className="wrap-anywhere">
        <TableRowAction onClick={onEdit}>{product.name}</TableRowAction>
      </TableCell>
      <TableCell className="tabular-nums lg:text-right">
        {stock && (
          <>
            <span className="lg:hidden">Còn </span>
            {stock.stockQuantity}
          </>
        )}
      </TableCell>
      <TableCell>
        <StatusBadge tone={tone}>{status}</StatusBadge>
      </TableCell>
    </TableRow>
  )
}
