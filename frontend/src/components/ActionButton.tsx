import { useMutation } from '@tanstack/react-query'
import type { ComponentProps } from 'react'
import { toast } from 'sonner'
import IconButton from './IconButton.tsx'

interface ActionButtonProps extends ComponentProps<typeof IconButton> {
  action: () => Promise<unknown>
}

export default function ActionButton({ action, ...props }: ActionButtonProps) {
  const { mutate, isPending } = useMutation({
    mutationFn: action,
    onError: (error) => toast.error(error.message),
  })
  return <IconButton disabled={isPending} onClick={() => mutate()} {...props} />
}
