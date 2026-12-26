import ImageFrame from '../../components/ImageFrame.tsx'
import StatusCells from '../../components/StatusCells.tsx'
import { TableCell, TableRow, TableRowAction } from '../../components/ui/table.tsx'
import { formatPeriod } from './period.ts'
import { promotionStatus, togglePromotion } from './promotionAdminApi.ts'
import type { Promotion } from './types.ts'

export default function PromotionRow({ promotion, onEdit }: { promotion: Promotion; onEdit: () => void }) {
  return (
    <TableRow>
      <TableCell className="wrap-anywhere">
        <div className="flex items-center gap-4">
          <ImageFrame title="" url={promotion.imageUrl} className="aspect-3/2 w-24 shrink-0" />
          <TableRowAction onClick={onEdit}>{promotion.title}</TableRowAction>
        </div>
      </TableCell>
      <TableCell className="whitespace-nowrap tabular-nums">{formatPeriod(promotion)}</TableCell>
      <StatusCells
        status={promotionStatus(promotion)}
        active={promotion.active}
        onToggle={() => togglePromotion(promotion)}
      />
    </TableRow>
  )
}
