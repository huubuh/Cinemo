import StatusCells from '../../components/StatusCells.tsx'
import { TableCell, TableRow, TableRowAction } from '../../components/ui/table.tsx'
import { formatPeriod } from './period.ts'
import { couponStatus, toggleCoupon } from './promotionAdminApi.ts'
import { formatDiscount, formatMinOrder } from './promotionApi.ts'
import type { Coupon } from './types.ts'

interface CouponRowProps {
  coupon: Coupon
  promotionTitle?: string
  onEdit: () => void
}

export default function CouponRow({ coupon, promotionTitle, onEdit }: CouponRowProps) {
  return (
    <TableRow>
      <TableCell className="wrap-anywhere">
        <TableRowAction onClick={onEdit}>{coupon.code}</TableRowAction>
        <p className="text-sm text-muted-foreground">{coupon.promotionId ? promotionTitle : 'Không công khai'}</p>
      </TableCell>
      <TableCell>
        <p>{formatDiscount(coupon)}</p>
        <p className="text-sm text-muted-foreground">{formatMinOrder(coupon)}</p>
      </TableCell>
      <TableCell className="whitespace-nowrap tabular-nums lg:text-right">
        <span className="lg:sr-only">Đã dùng </span>
        {coupon.usedCount}
        {coupon.usageLimit !== null && ` / ${coupon.usageLimit}`}
      </TableCell>
      <TableCell className="whitespace-nowrap tabular-nums">{formatPeriod(coupon)}</TableCell>
      <StatusCells status={couponStatus(coupon)} active={coupon.active} onToggle={() => toggleCoupon(coupon)} />
    </TableRow>
  )
}
