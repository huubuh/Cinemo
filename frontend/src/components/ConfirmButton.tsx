import { useMutation } from '@tanstack/react-query'
import type { LucideIcon } from 'lucide-react'
import type { ComponentProps } from 'react'
import { toast } from 'sonner'
import ConfirmContent from './ConfirmContent.tsx'
import IconButton from './IconButton.tsx'
import { AlertDialog, AlertDialogTrigger } from './ui/alert-dialog.tsx'
import { Button } from './ui/button.tsx'

interface ConfirmButtonProps extends Omit<ComponentProps<typeof Button>, 'title'> {
  title: string
  description?: string
  keepLabel?: string
  confirmVariant?: ComponentProps<typeof Button>['variant']
  label: string
  pendingLabel?: string
  icon?: LucideIcon
  action: () => Promise<unknown>
}

export default function ConfirmButton({
  title,
  description,
  keepLabel,
  confirmVariant,
  label,
  pendingLabel,
  icon,
  action,
  ...props
}: ConfirmButtonProps) {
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
      <ConfirmContent
        title={title}
        description={description}
        keepLabel={keepLabel}
        variant={confirmVariant}
        label={label}
        onConfirm={() => mutate()}
      />
    </AlertDialog>
  )
}
