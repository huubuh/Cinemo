import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'
import ApiForm from '../components/ApiForm.jsx'
import FormField from '../components/FormField.jsx'
import TextLink from '../components/TextLink.jsx'
import { EMAIL_NOT_VERIFIED, ensureVerificationSent, login } from '../features/auth/authApi.js'
import AuthPage from '../features/auth/AuthPage.jsx'
import ForgotPasswordLink from '../features/auth/ForgotPasswordLink.jsx'
import GoogleSignIn from '../features/auth/GoogleSignIn.jsx'
import { emailRules } from '../features/auth/rules.js'

export default function LoginPage() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const form = useForm({ defaultValues: { email: state?.email ?? '', password: '' } })
  const { errors } = form.formState

  async function handleLogin(values) {
    try {
      await login(values)
    } catch (error) {
      if (error.code !== EMAIL_NOT_VERIFIED) throw error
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
