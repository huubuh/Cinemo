import type { LucideIcon } from 'lucide-react'
import type { ComponentProps } from 'react'
import { Button } from './ui/button.tsx'

interface IconButtonProps extends ComponentProps<typeof Button> {
  icon: LucideIcon
  label: string
}

export default function IconButton({ icon: Icon, label, ...props }: IconButtonProps) {
  return (
    <Button type="button" variant="ghost" size="icon" aria-label={label} title={label} {...props}>
      <Icon />
    </Button>
  )
}
