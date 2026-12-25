import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button } from '../../components/ui/button.jsx'
import { bookingQuery } from '../booking/bookingApi.js'
import { createVnpayUrl } from './paymentApi.js'

export default function PayButton({ bookingId, returnError }) {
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
      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
      <Button type="button" size="lg" disabled={pay.isPending} onClick={() => pay.mutate()}>
        {pay.isPending ? 'Đang chuyển sang VNPAY…' : 'Thanh toán qua VNPAY'}
      </Button>
    </div>
  )
}
