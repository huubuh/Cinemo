import { Button } from '../../components/ui/button.jsx'

// fieldByCode: mã lỗi API → ô nhập
export default function AuthForm({ form, onSubmit, fieldByCode = {}, submitLabel, pendingLabel, children }) {
  const { errors, isSubmitting } = form.formState

  async function submit(values) {
    try {
      await onSubmit(values)
    } catch (error) {
      const field = fieldByCode[error.code] ?? 'root'
      if (field === 'otp') form.setValue('otp', '')
      form.setError(field, { message: error.message }, { shouldFocus: true })
    }
  }

  return (
    <form className="flex flex-col gap-5" noValidate onSubmit={form.handleSubmit(submit)}>
      {children}
      {errors.root && (
        <p className="text-destructive" role="alert">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? pendingLabel : submitLabel}
      </Button>
    </form>
  )
}
