import { useMutation } from '@tanstack/react-query'
import FormError from '../../components/FormError.tsx'
import ImageFrame from '../../components/ImageFrame.tsx'
import StatusBadge from '../../components/StatusBadge.tsx'
import { Button } from '../../components/ui/button.tsx'
import { BOOKING_STATUSES, bookedSeats } from '../../features/booking/bookingApi.ts'
import type { Booking } from '../../features/booking/types.ts'
import { deliver, findPickup, isGift, type Pickup } from '../../features/counter/counterApi.ts'
import ScanPanel from '../../features/counter/ScanPanel.tsx'
import { REDEMPTION_STATUSES } from '../../features/gift/giftApi.ts'
import type { GiftRedemption } from '../../features/gift/types.ts'
import { formatShortMoment } from '../../lib/date.ts'
import StaffPage from './StaffPage.tsx'

export default function DeliveryPage() {
  const search = useMutation({ mutationFn: findPickup })
  const delivery = useMutation({ mutationFn: deliver })
  const pickup = delivery.data ?? search.data

  function handleScan(code: string) {
    delivery.reset()
    search.mutate(code)
  }

  return (
    <StaffPage title="Giao hàng">
      <ScanPanel
        label="Nhập mã vé, mã đơn hoặc mã quà"
        submitLabel="Tìm"
        pending={search.isPending || delivery.isPending}
        onScan={handleScan}
      >
        <FormError className="text-base" message={search.error?.message} />
        {pickup && (
          <div className="flex flex-col gap-6 rounded bg-card p-6">
            {isGift(pickup) ? <GiftItem gift={pickup} /> : <OrderItems order={pickup} />}
            <FormError message={delivery.error?.message} />
            {canDeliver(pickup) && (
              <Button type="button" size="lg" disabled={delivery.isPending} onClick={() => delivery.mutate(pickup)}>
                {delivery.isPending ? 'Đang lưu…' : 'Đã giao'}
              </Button>
            )}
          </div>
        )}
      </ScanPanel>
    </StaffPage>
  )
}

const canDeliver = (pickup: Pickup) =>
  isGift(pickup)
    ? pickup.status === 'PENDING'
    : pickup.status === 'CONFIRMED' && pickup.products.length > 0 && !pickup.productsDeliveredAt

function OrderItems({ order }: { order: Booking }) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold tabular-nums">{order.code}</p>
          {order.seats.length > 0 && <p className="text-muted-foreground">Ghế {bookedSeats(order)}</p>}
        </div>
        {order.status === 'CANCELLED' && <StatusBadge tone="destructive">{BOOKING_STATUSES.CANCELLED}</StatusBadge>}
        {order.productsDeliveredAt && (
          <StatusBadge tone="success">Đã giao {formatShortMoment(order.productsDeliveredAt)}</StatusBadge>
        )}
      </div>
      {order.products.length > 0 ? (
        <ul className="flex flex-col gap-3 text-xl">
          {order.products.map(({ productId, name, quantity }) => (
            <li key={productId} className="flex gap-4">
              <span className="w-10 shrink-0 font-semibold tabular-nums">{quantity} ×</span>
              <span className="wrap-anywhere">{name}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p>Đơn không có bắp nước</p>
      )}
    </>
  )
}

function GiftItem({ gift }: { gift: GiftRedemption }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ImageFrame title="" url={gift.giftImageUrl} className="size-20 shrink-0 object-contain p-1" />
      <div className="min-w-36 flex-1">
        <p className="text-xl font-semibold wrap-anywhere">{gift.giftName}</p>
        <p className="tabular-nums text-muted-foreground">{gift.code}</p>
      </div>
      {gift.status !== 'PENDING' && (
        <StatusBadge tone={gift.status === 'FULFILLED' ? 'success' : 'muted'}>{REDEMPTION_STATUSES[gift.status]}</StatusBadge>
      )}
    </div>
  )
}
