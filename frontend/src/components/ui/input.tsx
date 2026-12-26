import { cn } from 'cn'
import type { ComponentProps } from 'react'

// shadcn/ui, đã chỉnh
function Input({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      data-slot="input"
      className={cn(
        'h-12 w-full min-w-0 rounded-md border border-input bg-card px-4 transition-colors placeholder:text-muted-foreground hover:border-foreground read-only:cursor-not-allowed read-only:opacity-50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
