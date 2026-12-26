import type { MouseEventHandler } from 'react'
import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from './ui/alert-dialog.tsx'
import { Button } from './ui/button.tsx'

interface ConfirmContentProps {
  title: string
  description?: string
  keepLabel?: string
  label: string
  onConfirm: MouseEventHandler
}

export default function ConfirmContent({
  title,
  description,
  keepLabel = 'Giữ lại',
  label,
  onConfirm,
}: ConfirmContentProps) {
  return (
    <AlertDialogContent>
      <AlertDialogTitle>{title}</AlertDialogTitle>
      {description && <AlertDialogDescription>{description}</AlertDialogDescription>}
      <div className="flex flex-wrap justify-end gap-3">
        <AlertDialogCancel asChild>
          <Button variant="outline">{keepLabel}</Button>
        </AlertDialogCancel>
        <AlertDialogAction asChild>
          <Button variant="destructive" onClick={onConfirm}>
            {label}
          </Button>
        </AlertDialogAction>
      </div>
    </AlertDialogContent>
  )
}
