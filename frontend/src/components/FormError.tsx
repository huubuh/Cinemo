import { cn } from 'cn'

export default function FormError({ message, className }: { message?: string; className?: string }) {
  if (!message) return null
  return (
    <p className={cn('text-sm text-destructive', className)} role="alert">
      {message}
    </p>
  )
}
