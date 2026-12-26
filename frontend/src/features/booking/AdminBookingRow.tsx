import StatusBadge from '../../components/StatusBadge.tsx'
import { TableCell, TableRow, TableRowAction } from '../../components/ui/table.tsx'
import { formatShortMoment } from '../../lib/date.ts'
import { formatMoney } from '../../lib/format.ts'
import { STATUS_TONES } from './bookingAdminApi.ts'
import { BOOKING_STATUSES } from './bookingApi.ts'
import type { AdminBooking } from './types.ts'

export default function AdminBookingRow({ booking, onOpen }: { booking: AdminBooking; onOpen: () => void }) {
  return (
    <TableRow>
      <TableCell className="wrap-anywhere">
        <TableRowAction onClick={onOpen}>{booking.code}</TableRowAction>
        <p className="text-sm text-muted-foreground tabular-nums">
          {formatShortMoment(booking.createdAt)}
        </p>
      </TableCell>
      <TableCell className="wrap-anywhere">
        <p>{booking.customerName}</p>
        <p className="text-sm text-muted-foreground">{booking.customerEmail}</p>
      </TableCell>
      <TableCell className="wrap-anywhere">
        <p>{booking.movieTitle}</p>
        <p className="text-sm text-muted-foreground tabular-nums">
          {booking.startsAt && `${formatShortMoment(booking.startsAt)}, `}
          {booking.cinemaName}
        </p>
      </TableCell>
      <TableCell className="whitespace-nowrap tabular-nums lg:text-right">{formatMoney(booking.totalAmount)}</TableCell>
      <TableCell>
        <StatusBadge tone={STATUS_TONES[booking.status]}>{BOOKING_STATUSES[booking.status]}</StatusBadge>
      </TableCell>
    </TableRow>
  )
}
