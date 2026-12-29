import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import QueryContent from '../../components/QueryContent.tsx'
import { formatShortMoment, formatTime } from '../../lib/date.ts'
import { formatMoney } from '../../lib/format.ts'
import { PAYMENT_LABELS } from './payment.ts'
import { shiftRefundsQuery } from './shiftAdminApi.ts'

export default function ShiftRefunds({ shiftId }: { shiftId: string }) {
  const query = useQuery(shiftRefundsQuery(shiftId))
  return (
    <section className="mt-6 border-t border-border pt-6">
      <h3 className="mb-2 font-sans font-semibold">Đơn đã hủy</h3>
      <QueryContent query={query}>
        {(refunds) => (
          <ul className="flex flex-col gap-3">
            {refunds.map((refund) => (
              <li key={refund.id}>
                <div className="flex items-center justify-between gap-6 font-semibold tabular-nums">
                  <Link to={`/admin/bookings?q=${refund.code}`} className="inline-flex min-h-11 items-center hover:text-primary">
                    {refund.code}
                  </Link>
                  <p>{formatMoney(refund.totalAmount)}</p>
                </div>
                <p className="whitespace-pre-line wrap-anywhere">{refund.reason}</p>
                <p className="mt-1 text-sm tabular-nums text-muted-foreground">
                  {PAYMENT_LABELS[refund.paymentMethod]}, hủy {formatTime(refund.refundedAt)}, bán{' '}
                  {formatShortMoment(refund.confirmedAt)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </QueryContent>
    </section>
  )
}
