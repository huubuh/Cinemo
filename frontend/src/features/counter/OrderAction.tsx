import StatusBadge from '../../components/StatusBadge.tsx'
import type { Booking } from '../booking/types.ts'
import RefundOrder from './RefundOrder.tsx'

export default function OrderAction({ order, onRefunded }: { order: Booking; onRefunded?: (order: Booking) => void }) {
  const blocked = refundBlock(order)
  if (blocked) return <p>{blocked}</p>
  if (order.status === 'CANCELLED' && !order.cashOwed) {
    return (
      <div>
        <StatusBadge tone="success">Đã hủy, đã trả tiền</StatusBadge>
      </div>
    )
  }
  return <RefundOrder order={order} onRefunded={onRefunded} />
}

function refundBlock({ status, paymentMethod, confirmedAt, productsDeliveredAt, tickets }: Booking) {
  if (!paymentMethod) return 'Đơn đặt online, không trả tiền tại quầy'
  if (!confirmedAt) return 'Đơn chưa thanh toán'
  if (status === 'CANCELLED' && paymentMethod === 'BANK_TRANSFER') return 'Đơn đã hủy, tiền hoàn qua VNPAY'
  if (status === 'CONFIRMED' && productsDeliveredAt) return 'Đã giao bắp nước, không hủy được'
  if (tickets.some((ticket) => ticket.status === 'USED')) return 'Vé đã được soát, không hủy được'
}
