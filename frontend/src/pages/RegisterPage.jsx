import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import { register } from '../features/auth/authApi.js'
import AuthForm from '../features/auth/AuthForm.jsx'
import AuthPage from '../features/auth/AuthPage.jsx'
import GoogleSignIn from '../features/auth/GoogleSignIn.jsx'
import { emailRules, newPasswordRules, PASSWORD_HINT } from '../features/auth/rules.js'

export default function RegisterPage() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const form = useForm({ defaultValues: { fullName: state?.fullName ?? '', email: state?.email ?? '', password: '' } })
  const { errors } = form.formState

  async function handleRegister(values) {
    await register(values)
    navigate('/verify-email', {
      state: { ...state, fullName: values.fullName, email: values.email, sentAt: Date.now() },
    })
  }

  return (
    <AuthPage title="Đăng ký" description={state?.purpose}>
      <AuthForm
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
          {...form.register('fullName', {
            validate: (value) => value.trim() !== '' || 'Họ tên không được để trống',
            maxLength: { value: 255, message: 'Họ tên tối đa 255 ký tự' },
          })}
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
      </AuthForm>
      <GoogleSignIn />
      <p className="mt-6 text-center text-muted-foreground">
        Đã có tài khoản?{' '}
        <Link
          to="/login"
          state={state}
          className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline"
        >
          Đăng nhập
        </Link>
      </p>
    </AuthPage>
  )
}
