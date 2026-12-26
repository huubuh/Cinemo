import { formatMoney } from '../../lib/format.ts'
import { BookingFact } from './BookingFact.tsx'
import type { Booking } from './types.ts'

export default function BookingCharges({ booking }: { booking: Booking }) {
  return (
    <>
      {booking.products.map(({ productId, name, quantity, unitPrice }) => (
        <BookingFact key={productId} label={`${quantity} × ${name}`}>
          {formatMoney(quantity * unitPrice)}
        </BookingFact>
      ))}
      {booking.couponCode && (
        <BookingFact label={`Mã ${booking.couponCode}`}>−{formatMoney(booking.discountAmount)}</BookingFact>
      )}
      <div className="flex items-baseline justify-between gap-6 not-first:mt-2">
        <dt>Tổng tiền</dt>
        <dd className="text-2xl font-semibold tabular-nums">{formatMoney(booking.totalAmount)}</dd>
      </div>
    </>
  )
}
