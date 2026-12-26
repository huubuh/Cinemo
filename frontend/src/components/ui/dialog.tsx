import { cn } from 'cn'
import { XIcon } from 'lucide-react'
import { Dialog as DialogPrimitive } from 'radix-ui'
import { type ReactNode, useState } from 'react'
import { Button } from './button.tsx'

// shadcn/ui, đã chỉnh
interface DialogProps {
  title?: string
  className?: string
  onClose: () => void
  children: ReactNode
}

export function Dialog({ title, className, onClose, children }: DialogProps) {
  // Trả focus khi đóng
  const [opener] = useState(() => document.activeElement)

  return (
    <DialogPrimitive.Root open onOpenChange={onClose}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 animate-fade bg-background/80" />
        <DialogPrimitive.Content
          data-slot="dialog-content"
          className={cn(
            'fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-128 -translate-1/2 animate-fade overflow-y-auto rounded-lg border border-border bg-popover p-6 text-popover-foreground',
            className,
          )}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            if (opener instanceof HTMLElement) opener.focus()
          }}
        >
          <div className="mb-6 flex items-start justify-between gap-4">
            <DialogPrimitive.Title className="font-sans text-xl font-semibold wrap-anywhere">{title}</DialogPrimitive.Title>
            <DialogPrimitive.Close asChild>
              <Button type="button" variant="ghost" size="icon" className="-m-2" aria-label="Đóng">
                <XIcon />
              </Button>
            </DialogPrimitive.Close>
          </div>
          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
