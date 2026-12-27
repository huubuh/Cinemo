import { RotateCwIcon } from 'lucide-react'
import ActionButton from '../../components/ActionButton.tsx'
import StatusBadge from '../../components/StatusBadge.tsx'
import { TableActionsCell, TableCell, TableRow } from '../../components/ui/table.tsx'
import { formatShortMoment } from '../../lib/date.ts'
import { formatMoney } from '../../lib/format.ts'
import { REFUND_STATUSES, REFUND_TONES, retryRefund } from './refundAdminApi.ts'
import type { AdminRefund } from './types.ts'

export default function AdminRefundRow({ refund }: { refund: AdminRefund }) {
  return (
    <TableRow>
      <TableCell className="wrap-anywhere">
        <p className="font-semibold">{refund.bookingCode}</p>
        <p className="text-sm text-muted-foreground">{refund.transactionReference}</p>
      </TableCell>
      <TableCell className="wrap-anywhere">
        <p>{refund.customerName}</p>
        <p className="text-sm text-muted-foreground">{refund.customerEmail}</p>
      </TableCell>
      <TableCell className="whitespace-nowrap tabular-nums">{formatShortMoment(refund.paidAt)}</TableCell>
      <TableCell className="whitespace-nowrap tabular-nums lg:text-right">{formatMoney(refund.amount)}</TableCell>
      <TableCell>
        <StatusBadge tone={REFUND_TONES[refund.status]}>{REFUND_STATUSES[refund.status]}</StatusBadge>
        <p className="mt-1 text-sm whitespace-nowrap text-muted-foreground tabular-nums">
          {refund.errorCode && `Mã VNPAY ${refund.errorCode}`}
          {refund.refundedAt && formatShortMoment(refund.refundedAt)}
        </p>
      </TableCell>
      <TableActionsCell>
        {refund.status === 'FAILED' && (
          <ActionButton icon={RotateCwIcon} label="Gửi lại" action={() => retryRefund(refund.id)} />
        )}
      </TableActionsCell>
    </TableRow>
  )
}
