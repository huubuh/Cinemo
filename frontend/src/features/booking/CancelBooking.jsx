import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../../components/ui/alert-dialog.jsx'
import { Button } from '../../components/ui/button.jsx'
import { bookedSeats, bookingQuery, cancelBooking } from './bookingApi.js'

export default function CancelBooking({ booking }) {
  const { id } = booking
  const queryClient = useQueryClient()
  const { mutate, isPending } = useMutation({
    mutationFn: () => cancelBooking(id),
    onError: (error) => {
      toast.error(error.message)
      queryClient.invalidateQueries(bookingQuery(id))
    },
  })
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button type="button" variant="ghost" disabled={isPending}>
          {isPending ? 'Đang hủy…' : 'Hủy đơn'}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent aria-describedby={undefined}>
        <AlertDialogTitle>Hủy đơn ghế {bookedSeats(booking)}?</AlertDialogTitle>
        <div className="flex flex-wrap justify-end gap-3">
          <AlertDialogCancel asChild>
            <Button variant="outline">Giữ lại</Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button variant="destructive" onClick={() => mutate()}>
              Hủy đơn
            </Button>
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
