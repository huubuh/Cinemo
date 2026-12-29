import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import FormError from '../../components/FormError.tsx'
import BookingCharges from '../../features/booking/BookingCharges.tsx'
import { BookingFact } from '../../features/booking/BookingFact.tsx'
import { bookedSeats } from '../../features/booking/bookingApi.ts'
import type { Booking } from '../../features/booking/types.ts'
import { findOrder } from '../../features/counter/counterApi.ts'
import OrderAction from '../../features/counter/OrderAction.tsx'
import { PAYMENT_LABELS } from '../../features/counter/payment.ts'
import ScanPanel from '../../features/counter/ScanPanel.tsx'
import { formatMoment } from '../../lib/date.ts'
import StaffPage from './StaffPage.tsx'

export default function RefundPage() {
  const [order, setOrder] = useState<Booking | null>(null)
  const search = useMutation({ mutationFn: findOrder, onMutate: () => setOrder(null), onSuccess: setOrder })

  return (
    <StaffPage title="Hủy đơn">
      <ScanPanel label="Nhập mã vé hoặc mã đơn" submitLabel="Tìm" pending={search.isPending} onScan={search.mutate}>
        <FormError className="text-base" message={search.error?.message} />
        {order && (
          <div className="flex flex-col gap-6 rounded bg-card p-6">
            <dl className="flex flex-col gap-3">
              <BookingFact label="Mã đơn">{order.code}</BookingFact>
              {order.confirmedAt && <BookingFact label="Bán lúc">{formatMoment(order.confirmedAt)}</BookingFact>}
              {order.seats.length > 0 && <BookingFact label="Ghế">{bookedSeats(order)}</BookingFact>}
              {order.paymentMethod && (
                <BookingFact label="Thanh toán">{PAYMENT_LABELS[order.paymentMethod]}</BookingFact>
              )}
              <BookingCharges booking={order} />
            </dl>
            <OrderAction order={order} onRefunded={setOrder} />
          </div>
        )}
      </ScanPanel>
    </StaffPage>
  )
}
