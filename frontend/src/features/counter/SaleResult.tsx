import { useMutation, useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'
import FormError from '../../components/FormError.tsx'
import { Button } from '../../components/ui/button.tsx'
import type { Booking } from '../booking/types.ts'
import { deliver, orderQuery } from './counterApi.ts'
import OrderReceipt, { PrintButton } from './OrderReceipt.tsx'
import RefundOrder from './RefundOrder.tsx'
import VnpayPayment from './VnpayPayment.tsx'

export default function SaleResult({ sale, onNext }: { sale: Booking; onNext: () => void }) {
  const { data: order } = useQuery({ ...orderQuery(sale.code), initialData: sale, enabled: sale.status === 'PENDING' })
  const delivery = useMutation({ mutationFn: deliver, onSuccess: onNext })

  function handleRefunded() {
    toast.success('Đã hủy đơn')
    onNext()
  }

  if (order.status !== 'CONFIRMED') {
    return (
      <div className="mx-auto max-w-152">
        <VnpayPayment order={order} onClosed={onNext} />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-152">
      <OrderReceipt order={order} />
      <div className="mt-6 grid grid-cols-2 gap-3 print:hidden">
        <PrintButton />
        <RefundOrder order={order} onRefunded={handleRefunded} />
        <FormError className="col-span-2" message={delivery.error?.message} />
        {order.products.length > 0 ? (
          <Button
            type="button"
            size="lg"
            className="col-span-2"
            disabled={delivery.isPending}
            onClick={() => delivery.mutate(order)}
          >
            {delivery.isPending ? 'Đang lưu…' : 'Đã giao bắp nước'}
          </Button>
        ) : (
          <Button type="button" size="lg" className="col-span-2" onClick={onNext}>
            Đơn mới
          </Button>
        )}
      </div>
    </div>
  )
}
