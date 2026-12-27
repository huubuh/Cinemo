import { useQuery } from '@tanstack/react-query'
import { formatMoney } from '../../lib/format.ts'
import { BookingFact } from '../booking/BookingFact.tsx'
import { refundsQuery } from './paymentApi.ts'

export default function RefundFacts({ bookingId, paid = false }: { bookingId: string; paid?: boolean }) {
  const { data: refunds = [] } = useQuery(refundsQuery(bookingId, paid))
  if (refunds.length === 0) return paid && <p>Tiền đã trừ sẽ được hoàn tự động</p>
  return (
    <dl className="flex flex-col gap-3" aria-live="polite">
      {refunds.map(({ id, amount, status }) => (
        // Hoàn lỗi do rạp xử lý
        <BookingFact key={id} label={status === 'SUCCESS' ? 'Đã gửi hoàn tiền' : 'Đang hoàn tiền'}>
          {formatMoney(amount)}
        </BookingFact>
      ))}
    </dl>
  )
}
