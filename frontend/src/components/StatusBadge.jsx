import { cn } from 'cn'

const TONES = {
  success: 'bg-success/15 text-success',
  destructive: 'bg-destructive/15 text-destructive',
  muted: 'bg-foreground/10 text-muted-foreground',
}

export default function StatusBadge({ tone, children }) {
  return (
    <span className={cn('inline-flex rounded-full px-3 py-1 text-sm font-semibold whitespace-nowrap', TONES[tone])}>
      {children}
    </span>
  )
}
