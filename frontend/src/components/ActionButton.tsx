import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import IconButton from './IconButton.tsx'

export default function ActionButton({ action, ...props }) {
  const { mutate, isPending } = useMutation({
    mutationFn: action,
    onError: (error) => toast.error(error.message),
  })
  return <IconButton disabled={isPending} onClick={() => mutate()} {...props} />
}
