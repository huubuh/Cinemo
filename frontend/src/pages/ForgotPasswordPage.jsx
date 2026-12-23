import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import { forgotPassword } from '../features/auth/authApi.js'
import AuthForm from '../features/auth/AuthForm.jsx'
import AuthPage from '../features/auth/AuthPage.jsx'
import { emailRules } from '../features/auth/rules.js'

export default function ForgotPasswordPage() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const form = useForm({ defaultValues: { email: state?.email ?? '' } })

  async function handleSend({ email }) {
    await forgotPassword(email)
    navigate('/reset-password', { state: { ...state, email, sentAt: Date.now() } })
  }

  return (
    <AuthPage title="Quên mật khẩu">
      <AuthForm form={form} onSubmit={handleSend} submitLabel="Gửi mã" pendingLabel="Đang gửi mã…">
        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          autoFocus
          error={form.formState.errors.email}
          {...form.register('email', emailRules)}
        />
      </AuthForm>
    </AuthPage>
  )
}
