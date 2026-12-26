import { cn } from 'cn'
import { toast } from 'sonner'
import { Button } from './ui/button.tsx'

// fieldByCode: mã lỗi API → ô nhập
export default function ApiForm({
  form,
  onSubmit,
  fieldByCode = {},
  clearOnError,
  submitLabel = 'Lưu',
  pendingLabel = 'Đang lưu…',
  savedMessage,
  className,
  submitClassName,
  children,
}) {
  const { errors, isSubmitting } = form.formState

  async function submit(values) {
    try {
      await onSubmit(values)
      if (savedMessage) toast.success(savedMessage)
    } catch (error) {
      const field = fieldByCode[error.code] ?? 'root'
      if (field === clearOnError) form.setValue(field, '')
      form.setError(field, { message: error.message }, { shouldFocus: true })
    }
  }

  return (
    <form className={cn('flex flex-col gap-5', className)} noValidate onSubmit={form.handleSubmit(submit)}>
      {children}
      {errors.root && (
        <p className="col-span-full text-destructive" role="alert">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" size="lg" className={submitClassName} disabled={isSubmitting}>
        {isSubmitting ? pendingLabel : submitLabel}
      </Button>
    </form>
  )
}
