import { formatMoney } from '../../lib/format.ts'
import { bookedSeats } from './bookingApi.ts'

export default function BookingSummary({ booking }) {
  const facts = [
    ['Mã đơn', booking.code],
    // Vé đã ghi tên ghế
    ...(booking.status === 'CONFIRMED' ? [] : [['Ghế', bookedSeats(booking)]]),
  ]
  return (
    <dl className="flex flex-col gap-3">
      {facts.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-6">
          <dt className="shrink-0 text-muted-foreground">{label}</dt>
          <dd className="text-right tabular-nums wrap-anywhere">{value}</dd>
        </div>
      ))}
      <div className="mt-2 flex items-baseline justify-between gap-6">
        <dt>Tổng tiền</dt>
        <dd className="text-2xl font-semibold tabular-nums">{formatMoney(booking.totalAmount)}</dd>
      </div>
    </dl>
  )
}
