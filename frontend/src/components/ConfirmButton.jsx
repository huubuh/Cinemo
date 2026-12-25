import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import ConfirmContent from './ConfirmContent.jsx'
import { AlertDialog, AlertDialogTrigger } from './ui/alert-dialog.jsx'
import { Button } from './ui/button.jsx'

export default function ConfirmButton({ title, description, label, pendingLabel, action, ...props }) {
  const { mutate, isPending } = useMutation({
    mutationFn: action,
    onError: (error) => toast.error(error.message),
  })
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button type="button" variant="ghost" disabled={isPending} {...props}>
          {isPending ? pendingLabel : label}
        </Button>
      </AlertDialogTrigger>
      <ConfirmContent title={title} description={description} label={label} onConfirm={() => mutate()} />
    </AlertDialog>
  )
}
