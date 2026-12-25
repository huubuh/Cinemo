import { useForm } from 'react-hook-form'
import { Navigate, useLocation } from 'react-router-dom'
import ApiForm from '../components/ApiForm.jsx'
import { resendVerification, verifyEmail } from '../features/auth/authApi.js'
import AuthPage from '../features/auth/AuthPage.jsx'
import OtpField from '../features/auth/OtpField.jsx'
import SentToEmail from '../features/auth/SentToEmail.jsx'

export default function VerifyEmailPage() {
  const { state } = useLocation()
  const form = useForm({ defaultValues: { otp: '' } })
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
        <OtpField form={form} sentAt={state.sentAt} onResend={() => resendVerification(email)} />
      </ApiForm>
    </AuthPage>
  )
}
