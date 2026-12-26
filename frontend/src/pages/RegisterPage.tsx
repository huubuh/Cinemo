import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'
import ApiForm from '../components/ApiForm.tsx'
import FormField from '../components/FormField.tsx'
import TextLink from '../components/TextLink.tsx'
import { register } from '../features/auth/authApi.ts'
import AuthPage from '../features/auth/AuthPage.tsx'
import GoogleSignIn from '../features/auth/GoogleSignIn.tsx'
import { emailRules, fullNameRules, newPasswordRules, PASSWORD_HINT } from '../features/auth/rules.ts'
import type { AuthState } from '../features/auth/types.ts'

export default function RegisterPage() {
  const state: AuthState | null = useLocation().state
  const navigate = useNavigate()
  const form = useForm({ defaultValues: { fullName: state?.fullName ?? '', email: state?.email ?? '', password: '' } })
  const { errors } = form.formState

  async function handleRegister(values: Parameters<typeof register>[0]) {
    await register(values)
    navigate('/verify-email', {
      state: { ...state, fullName: values.fullName, email: values.email, sentAt: Date.now() },
    })
  }

  return (
    <AuthPage title="Đăng ký" description={state?.purpose}>
      <ApiForm
        form={form}
        onSubmit={handleRegister}
        fieldByCode={{ 1002: 'email', 1109: 'password' }}
        submitLabel="Đăng ký"
        pendingLabel="Đang gửi mã…"
      >
        <FormField
          label="Họ tên"
          autoComplete="name"
          autoFocus={!state?.fullName}
          error={errors.fullName}
          {...form.register('fullName', fullNameRules)}
        />
        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          autoFocus={Boolean(state?.fullName)}
          error={errors.email}
          {...form.register('email', emailRules)}
        />
        <FormField
          label="Mật khẩu"
          type="password"
          autoComplete="new-password"
          hint={PASSWORD_HINT}
          error={errors.password}
          {...form.register('password', newPasswordRules)}
        />
      </ApiForm>
      <GoogleSignIn />
      <p className="mt-6 text-center text-muted-foreground">
        Đã có tài khoản?{' '}
        <TextLink to="/login" state={state}>
          Đăng nhập
        </TextLink>
      </p>
    </AuthPage>
  )
}
