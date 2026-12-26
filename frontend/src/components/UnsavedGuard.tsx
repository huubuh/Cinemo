import type { MouseEvent } from 'react'
import { useBeforeUnload, useBlocker } from 'react-router-dom'
import ConfirmContent from './ConfirmContent.tsx'
import { AlertDialog } from './ui/alert-dialog.tsx'

export default function UnsavedGuard({ when }: { when: boolean }) {
  const blocker = useBlocker(when)
  useBeforeUnload((event) => {
    if (when) event.preventDefault()
  })

  function handleLeave(event: MouseEvent) {
    // Hộp thoại tự đóng nghĩa là ở lại
    event.preventDefault()
    blocker.proceed?.()
  }

  return (
    <AlertDialog open={blocker.state === 'blocked'} onOpenChange={() => blocker.reset?.()}>
      <ConfirmContent
        title="Bỏ các thay đổi chưa lưu?"
        keepLabel="Ở lại"
        label="Bỏ thay đổi"
        onConfirm={handleLeave}
      />
    </AlertDialog>
  )
}
