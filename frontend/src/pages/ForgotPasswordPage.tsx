import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'
import ApiForm from '../components/ApiForm.tsx'
import FormField from '../components/FormField.tsx'
import { forgotPassword } from '../features/auth/authApi.ts'
import AuthPage from '../features/auth/AuthPage.tsx'
import { emailRules } from '../features/auth/rules.ts'
import type { AuthState } from '../features/auth/types.ts'

export default function ForgotPasswordPage() {
  const state: AuthState | null = useLocation().state
  const navigate = useNavigate()
  const form = useForm({ defaultValues: { email: state?.email ?? '' } })

  async function handleSend({ email }: { email: string }) {
    await forgotPassword(email)
    navigate('/reset-password', { state: { ...state, email, sentAt: Date.now() } })
  }

  return (
    <AuthPage title="Quên mật khẩu">
      <ApiForm form={form} onSubmit={handleSend} submitLabel="Gửi mã" pendingLabel="Đang gửi mã…">
        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          autoFocus
          error={form.formState.errors.email}
          {...form.register('email', emailRules)}
        />
      </ApiForm>
    </AuthPage>
  )
}
