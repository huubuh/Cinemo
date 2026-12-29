import { useQuery } from '@tanstack/react-query'
import { QRCodeSVG } from 'qrcode.react'
import { toast } from 'sonner'
import ConfirmButton from '../../components/ConfirmButton.tsx'
import FormError from '../../components/FormError.tsx'
import { Button } from '../../components/ui/button.tsx'
import { useSecondsLeft } from '../../lib/useSecondsLeft.ts'
import BookingSummary from '../booking/BookingSummary.tsx'
import HoldTimer from '../booking/HoldTimer.tsx'
import type { Booking } from '../booking/types.ts'
import { counterVnpayQuery, vnpayCheckQuery } from '../payment/paymentApi.ts'
import { cancelSale } from './counterApi.ts'

export default function VnpayPayment({ order, onClosed }: { order: Booking; onClosed: () => void }) {
  const secondsLeft = useSecondsLeft(Date.parse(order.expiresAt))
  const waiting = order.status === 'PENDING' && secondsLeft > 0
  const { data: payment, error, isLoadingError } = useQuery({ ...counterVnpayQuery(order.code), enabled: waiting })
  useQuery(vnpayCheckQuery(order.id, waiting))

  if (!waiting) {
    return (
      <div className="flex flex-col gap-6 rounded bg-card p-4 py-6 sm:p-8">
        <p className="font-semibold" role="status">
          Đơn {order.code} {order.status === 'CANCELLED' ? 'đã hủy' : 'đã hết hạn'}
        </p>
        <Button type="button" size="lg" onClick={onClosed}>
          Đóng
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 rounded bg-card p-4 py-6 sm:p-8">
      {isLoadingError ? (
        <FormError className="text-base" message={error.message} />
      ) : (
        <div className="mx-auto aspect-square w-full max-w-88">
          {payment && (
            <QRCodeSVG value={payment.paymentUrl} size={352} marginSize={3} className="size-full rounded" title="Mã QR VNPAY" />
          )}
        </div>
      )}
      <BookingSummary booking={order} />
      {order.seats.length > 0 && <HoldTimer expiresAt={order.expiresAt} secondsLeft={secondsLeft} />}
      <ConfirmButton
        variant="outline"
        size="lg"
        title={`Hủy đơn ${order.code}?`}
        label="Hủy đơn"
        pendingLabel="Đang hủy…"
        action={async () => {
          await cancelSale(order)
          toast.success('Đã hủy đơn')
          onClosed()
        }}
      />
    </div>
  )
}
