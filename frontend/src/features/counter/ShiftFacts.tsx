import { formatMoment } from '../../lib/date.ts'
import { formatMoney } from '../../lib/format.ts'
import { BookingFact } from '../booking/BookingFact.tsx'
import { cashDifference } from './shiftCash.ts'
import type { Shift } from './types.ts'

export default function ShiftFacts({ shift }: { shift: Shift }) {
  const difference = cashDifference(shift)
  return (
    <dl className="flex flex-col gap-3">
      <BookingFact label="Mở ca lúc">{formatMoment(shift.startsAt)}</BookingFact>
      {shift.endsAt && <BookingFact label="Đóng ca lúc">{formatMoment(shift.endsAt)}</BookingFact>}
      <BookingFact label="Tiền đầu ca">{formatMoney(shift.openingCash)}</BookingFact>
      <BookingFact label="Bán thu tiền mặt">{formatMoney(shift.soldCash)}</BookingFact>
      {shift.refundedCash > 0 && <BookingFact label="Trả khách tiền mặt">−{formatMoney(shift.refundedCash)}</BookingFact>}
      <BookingFact label="Tiền phải có">{formatMoney(shift.expectedCash)}</BookingFact>
      {shift.closingCash !== null && (
        <BookingFact label="Tiền đếm được">{formatMoney(shift.closingCash)}</BookingFact>
      )}
      {difference && (
        <BookingFact label={difference.label}>
          <span className={difference.amount === 0 ? 'text-success' : 'font-semibold text-destructive'}>
            {formatMoney(difference.amount)}
          </span>
        </BookingFact>
      )}
      {shift.soldTransfer > 0 && (
        <BookingFact label="Bán thu VNPAY">{formatMoney(shift.soldTransfer)}</BookingFact>
      )}
      {shift.refundedTransfer > 0 && (
        <BookingFact label="VNPAY hoàn khách">−{formatMoney(shift.refundedTransfer)}</BookingFact>
      )}
      {shift.report && (
        <div>
          <dt className="text-muted-foreground">Ghi chú</dt>
          <dd className="mt-1 whitespace-pre-line wrap-anywhere">{shift.report}</dd>
        </div>
      )}
    </dl>
  )
}
