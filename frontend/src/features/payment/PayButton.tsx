import { useMutation, useQueryClient } from '@tanstack/react-query'
import FormError from '../../components/FormError.tsx'
import { Button } from '../../components/ui/button.tsx'
import { bookingQuery } from '../booking/bookingApi.ts'
import { createVnpayUrl } from './paymentApi.ts'

export default function PayButton({ bookingId, returnError }: { bookingId: string; returnError?: string }) {
  const queryClient = useQueryClient()
  const pay = useMutation({
    mutationFn: () => createVnpayUrl(bookingId),
    onSuccess: ({ paymentUrl }) => window.location.assign(paymentUrl),
    // Đơn có thể vừa đổi trạng thái
    onError: () => queryClient.invalidateQueries(bookingQuery(bookingId)),
  })
  const error = pay.isIdle ? returnError : pay.error?.message
  return (
    <div className="flex flex-col gap-4">
      <FormError message={error} />
      <Button type="button" size="lg" disabled={pay.isPending} onClick={() => pay.mutate()}>
        {pay.isPending ? 'Đang chuyển sang VNPAY…' : 'Thanh toán qua VNPAY'}
      </Button>
    </div>
  )
}
