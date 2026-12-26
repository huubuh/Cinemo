import { useForm } from 'react-hook-form'
import { Navigate, useLocation } from 'react-router-dom'
import ApiForm from '../components/ApiForm.tsx'
import { resendVerification, verifyEmail } from '../features/auth/authApi.ts'
import AuthPage from '../features/auth/AuthPage.tsx'
import OtpField from '../features/auth/OtpField.tsx'
import SentToEmail from '../features/auth/SentToEmail.tsx'
import type { AuthState, OtpValues } from '../features/auth/types.ts'

export default function VerifyEmailPage() {
  const state: AuthState | null = useLocation().state
  const form = useForm<OtpValues>({ defaultValues: { otp: '' } })
  const email = state?.email
  if (!email) return <Navigate to="/login" replace />

  return (
    <AuthPage
      title="Xác minh email"
      description={
        <>
          Mã đã gửi tới <SentToEmail state={state} editPath="/register" />
        </>
      }
    >
      <ApiForm
        form={form}
        onSubmit={({ otp }) => verifyEmail({ email, otp })}
        fieldByCode={{ 1104: 'otp' }}
        clearOnError="otp"
        submitLabel="Xác minh"
        pendingLabel="Đang xác minh…"
      >
        <OtpField form={form} sentAt={state.sentAt ?? 0} onResend={() => resendVerification(email)} />
      </ApiForm>
    </AuthPage>
  )
}
