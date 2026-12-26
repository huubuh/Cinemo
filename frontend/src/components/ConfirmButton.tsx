import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import ConfirmContent from './ConfirmContent.tsx'
import IconButton from './IconButton.tsx'
import { AlertDialog, AlertDialogTrigger } from './ui/alert-dialog.tsx'
import { Button } from './ui/button.tsx'

export default function ConfirmButton({ title, description, label, pendingLabel, icon, action, ...props }) {
  const { mutate, isPending } = useMutation({
    mutationFn: action,
    onError: (error) => toast.error(error.message),
  })
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {icon ? (
          <IconButton icon={icon} label={label} disabled={isPending} {...props} />
        ) : (
          <Button type="button" variant="ghost" disabled={isPending} {...props}>
            {isPending ? pendingLabel : label}
          </Button>
        )}
      </AlertDialogTrigger>
      <ConfirmContent title={title} description={description} label={label} onConfirm={() => mutate()} />
    </AlertDialog>
  )
}
