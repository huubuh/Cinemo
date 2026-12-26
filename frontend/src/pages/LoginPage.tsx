import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'
import ApiForm from '../components/ApiForm.tsx'
import FormField from '../components/FormField.tsx'
import TextLink from '../components/TextLink.tsx'
import { EMAIL_NOT_VERIFIED, ensureVerificationSent, login } from '../features/auth/authApi.ts'
import AuthPage from '../features/auth/AuthPage.tsx'
import ForgotPasswordLink from '../features/auth/ForgotPasswordLink.tsx'
import GoogleSignIn from '../features/auth/GoogleSignIn.tsx'
import { emailRules } from '../features/auth/rules.ts'
import type { AuthState } from '../features/auth/types.ts'
import { ApiError } from '../lib/apiClient.ts'

export default function LoginPage() {
  const state: AuthState | null = useLocation().state
  const navigate = useNavigate()
  const form = useForm({ defaultValues: { email: state?.email ?? '', password: '' } })
  const { errors } = form.formState

  async function handleLogin(values: { email: string; password: string }) {
    try {
      await login(values)
    } catch (error) {
      if (!(error instanceof ApiError) || error.code !== EMAIL_NOT_VERIFIED) throw error
      await ensureVerificationSent(values.email)
      navigate('/verify-email', { state: { ...state, email: values.email, sentAt: Date.now() } })
    }
  }

  return (
    <AuthPage title="Đăng nhập" description={state?.purpose}>
      <ApiForm form={form} onSubmit={handleLogin} submitLabel="Đăng nhập" pendingLabel="Đang đăng nhập…">
        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          autoFocus={!state?.email}
          error={errors.email}
          {...form.register('email', emailRules)}
        />
        <FormField
          label="Mật khẩu"
          type="password"
          autoComplete="current-password"
          autoFocus={Boolean(state?.email)}
          action={<ForgotPasswordLink state={state} />}
          error={errors.password}
          {...form.register('password', { required: 'Mật khẩu không được để trống' })}
        />
      </ApiForm>
      <GoogleSignIn />
      <p className="mt-6 text-center text-muted-foreground">
        Chưa có tài khoản?{' '}
        <TextLink to="/register" state={state}>
          Đăng ký
        </TextLink>
      </p>
    </AuthPage>
  )
}
