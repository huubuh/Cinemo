import { useMutation } from '@tanstack/react-query'
import FormError from '../../components/FormError.tsx'
import { Button } from '../../components/ui/button.tsx'
import { confirmFreeBooking } from './bookingApi.ts'

export default function ConfirmFree({ bookingId }: { bookingId: string }) {
  const confirm = useMutation({ mutationFn: () => confirmFreeBooking(bookingId) })
  return (
    <div className="flex flex-col gap-4">
      <FormError message={confirm.error?.message} />
      <Button type="button" size="lg" disabled={confirm.isPending} onClick={() => confirm.mutate()}>
        {confirm.isPending ? 'Đang đặt vé…' : 'Hoàn tất đặt vé'}
      </Button>
    </div>
  )
}
