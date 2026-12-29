import StatusBadge from '../../components/StatusBadge.tsx'
import { TableCell, TableRow, TableRowAction } from '../../components/ui/table.tsx'
import { formatShortMoment } from '../../lib/date.ts'
import { formatMoney } from '../../lib/format.ts'
import { cashDifference } from './shiftCash.ts'
import type { Shift } from './types.ts'

export default function AdminShiftRow({ shift, onOpen }: { shift: Shift; onOpen: () => void }) {
  const difference = cashDifference(shift)
  return (
    <TableRow>
      <TableCell className="wrap-anywhere">
        <TableRowAction onClick={onOpen}>{shift.staffName}</TableRowAction>
        <p className="text-sm text-muted-foreground">{shift.cinemaName}</p>
      </TableCell>
      <TableCell className="whitespace-nowrap tabular-nums">
        <p>{formatShortMoment(shift.startsAt)}</p>
        {shift.endsAt && <p className="text-sm text-muted-foreground">đến {formatShortMoment(shift.endsAt)}</p>}
      </TableCell>
      <TableCell className="whitespace-nowrap tabular-nums lg:text-right">
        <span className="text-muted-foreground lg:hidden">Phải có </span>
        {formatMoney(shift.expectedCash)}
      </TableCell>
      <TableCell className="whitespace-nowrap tabular-nums lg:text-right">
        {shift.closingCash !== null && (
          <>
            <span className="text-muted-foreground lg:hidden">Đếm được </span>
            {formatMoney(shift.closingCash)}
          </>
        )}
      </TableCell>
      <TableCell>
        {!difference ? (
          <StatusBadge tone="muted">Đang mở</StatusBadge>
        ) : difference.amount === 0 ? (
          <StatusBadge tone="success">Khớp</StatusBadge>
        ) : (
          <StatusBadge tone="destructive">
            {difference.label} {formatMoney(difference.amount)}
          </StatusBadge>
        )}
      </TableCell>
      <TableCell className="wrap-anywhere lg:max-w-60">
        {shift.report && <p className="line-clamp-2 text-sm text-muted-foreground">{shift.report}</p>}
      </TableCell>
    </TableRow>
  )
}
