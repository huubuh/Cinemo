import { useState } from 'react'
import ConfirmButton from '../../components/ConfirmButton.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import type { Booking } from '../booking/types.ts'
import { refundOrder } from './counterApi.ts'
import { payBackText } from './payment.ts'
import RefundForm from './RefundForm.tsx'

interface RefundOrderProps {
  order: Booking
  onRefunded?: (order: Booking) => void
}

export default function RefundOrder({ order, onRefunded }: RefundOrderProps) {
  const [asking, setAsking] = useState(false)

  if (order.cashOwed) {
    return (
      <ConfirmButton
        variant="outline"
        size="lg"
        title={`Trả tiền đơn ${order.code}?`}
        description={payBackText(order)}
        keepLabel="Để sau"
        label="Trả tiền"
        pendingLabel="Đang lưu…"
        action={() => refundOrder(order).then(onRefunded)}
      />
    )
  }
  return (
    <>
      <Button type="button" variant="outline" size="lg" onClick={() => setAsking(true)}>
        Hủy đơn
      </Button>
      {asking && (
        <Dialog title={`Hủy đơn ${order.code}?`} onClose={() => setAsking(false)}>
          <RefundForm order={order} onRefunded={onRefunded} />
        </Dialog>
      )}
    </>
  )
}
