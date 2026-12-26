import { useForm } from 'react-hook-form'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import ApiForm from '../components/ApiForm.tsx'
import FormField from '../components/FormField.tsx'
import { forgotPassword, resetPassword } from '../features/auth/authApi.ts'
import AuthPage from '../features/auth/AuthPage.tsx'
import OtpField from '../features/auth/OtpField.tsx'
import { newPasswordRules, PASSWORD_HINT } from '../features/auth/rules.ts'
import SentToEmail from '../features/auth/SentToEmail.tsx'

export default function ResetPasswordPage() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const form = useForm({ defaultValues: { otp: '', newPassword: '' } })
  const email = state?.email
  if (!email) return <Navigate to="/forgot-password" replace />

  async function handleReset(values) {
    await resetPassword({ email, ...values })
    toast.success('Đã đổi mật khẩu, mời đăng nhập lại')
    navigate('/login', { replace: true, state: { from: state.from, purpose: state.purpose, email } })
  }

  return (
    <AuthPage
      title="Đặt lại mật khẩu"
      description={
        <>
          Nếu đã đăng ký, mã được gửi tới <SentToEmail state={state} editPath="/forgot-password" />
        </>
      }
    >
      <ApiForm
        form={form}
        onSubmit={handleReset}
        fieldByCode={{ 1104: 'otp', 1106: 'newPassword', 1109: 'newPassword' }}
        clearOnError="otp"
        submitLabel="Đặt lại mật khẩu"
      >
        <OtpField
          form={form}
          sentAt={state.sentAt}
          onResend={() => forgotPassword(email)}
          onComplete={() => form.setFocus('newPassword')}
        />
        <FormField
          label="Mật khẩu mới"
          type="password"
          autoComplete="new-password"
          hint={PASSWORD_HINT}
          error={form.formState.errors.newPassword}
          {...form.register('newPassword', newPasswordRules)}
        />
      </ApiForm>
    </AuthPage>
  )
}
