import ImageFrame from '../../components/ImageFrame.tsx'
import StatusCells from '../../components/StatusCells.tsx'
import { TableCell, TableRow, TableRowAction } from '../../components/ui/table.tsx'
import { formatNumber } from '../../lib/format.ts'
import { giftStatus, toggleGift } from './giftAdminApi.ts'
import type { Gift } from './types.ts'

export default function GiftRow({ gift, onEdit }: { gift: Gift; onEdit: () => void }) {
  return (
    <TableRow>
      <TableCell className="wrap-anywhere">
        <div className="flex items-center gap-4">
          <ImageFrame title="" url={gift.imageUrl} className="size-14 shrink-0 object-contain" />
          <div>
            <TableRowAction onClick={onEdit}>{gift.name}</TableRowAction>
            <p className="line-clamp-2 text-sm text-muted-foreground">{gift.description}</p>
          </div>
        </div>
      </TableCell>
      <TableCell className="whitespace-nowrap tabular-nums lg:text-right">
        {formatNumber(gift.pointsRequired)}
        <span className="lg:sr-only"> điểm</span>
      </TableCell>
      <TableCell className="whitespace-nowrap tabular-nums lg:text-right">
        <span className="lg:sr-only">Còn </span>
        {formatNumber(gift.stockQuantity)}
      </TableCell>
      <StatusCells status={giftStatus(gift)} active={gift.active} onToggle={() => toggleGift(gift)} />
    </TableRow>
  )
}
