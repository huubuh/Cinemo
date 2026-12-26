import { useId, useState } from 'react'
import { Controller } from 'react-hook-form'
import { toast } from 'sonner'
import { InputOTP } from '../../components/ui/input-otp.tsx'
import { useSecondsLeft } from '../../lib/useSecondsLeft.ts'
import { OTP_LENGTH, otpRules } from './rules.ts'

const RESEND_WAIT = 60_000

const submitForm = (input) => input.form.requestSubmit()

export default function OtpField({ form, sentAt, onResend, onComplete = submitForm }) {
  const id = useId()
  const [lastSentAt, setLastSentAt] = useState(sentAt)
  const [sending, setSending] = useState(false)
  const secondsLeft = useSecondsLeft(lastSentAt + RESEND_WAIT)
  const error = form.formState.errors.otp

  async function resend() {
    setSending(true)
    try {
      await onResend()
      setLastSentAt(Date.now())
      form.resetField('otp')
      form.setFocus('otp')
      toast.success('Đã gửi mã mới')
    } catch (failure) {
      form.setError('otp', { message: failure.message })
    } finally {
      setSending(false)
    }
  }

  return (
    <div>
      <label htmlFor={id} className="sr-only">
        Mã xác minh {OTP_LENGTH} số
      </label>
      <Controller
        name="otp"
        control={form.control}
        rules={otpRules}
        render={({ field }) => (
          <InputOTP
            {...field}
            id={id}
            maxLength={OTP_LENGTH}
            autoFocus
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-note` : undefined}
            onComplete={() => onComplete(document.getElementById(id))}
          />
        )}
      />
      {error && (
        <p id={`${id}-note`} className="mt-3 text-center text-sm text-destructive" role="alert">
          {error.message}
        </p>
      )}
      <div className="mt-2 text-center text-sm">
        <button
          type="button"
          className="min-h-11 hover:text-primary disabled:cursor-default disabled:text-muted-foreground"
          disabled={sending || secondsLeft > 0}
          onClick={resend}
        >
          {secondsLeft > 0 ? `Gửi lại mã sau ${secondsLeft} giây` : 'Gửi lại mã'}
        </button>
      </div>
    </div>
  )
}
