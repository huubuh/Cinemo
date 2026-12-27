import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '../../components/ui/button.tsx'
import { forgotPassword } from './authApi.ts'

// Tài khoản Google xác nhận qua OTP
export default function SetPasswordButton({ email }: { email: string }) {
  const navigate = useNavigate()
  const send = useMutation({
    mutationFn: () => forgotPassword(email),
    onSuccess: () => navigate('/reset-password', { state: { email, sentAt: Date.now(), from: '/account' } }),
    onError: (error) => toast.error(error.message),
  })
  return (
    <Button type="button" variant="outline" disabled={send.isPending} onClick={() => send.mutate()}>
      {send.isPending ? 'Đang gửi mã…' : 'Đặt mật khẩu'}
    </Button>
  )
}
