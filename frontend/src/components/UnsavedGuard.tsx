import { useBeforeUnload, useBlocker } from 'react-router-dom'
import ConfirmContent from './ConfirmContent.tsx'
import { AlertDialog } from './ui/alert-dialog.tsx'

export default function UnsavedGuard({ when }) {
  const blocker = useBlocker(when)
  useBeforeUnload((event) => when && event.preventDefault())

  function handleLeave(event) {
    // Hộp thoại tự đóng nghĩa là ở lại
    event.preventDefault()
    blocker.proceed()
  }

  return (
    <AlertDialog open={blocker.state === 'blocked'} onOpenChange={() => blocker.reset()}>
      <ConfirmContent
        title="Bỏ các thay đổi chưa lưu?"
        keepLabel="Ở lại"
        label="Bỏ thay đổi"
        onConfirm={handleLeave}
      />
    </AlertDialog>
  )
}
