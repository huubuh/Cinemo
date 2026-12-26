import { cn } from 'cn'
import type { ReactNode } from 'react'
import type { FieldValues, Path, PathValue, UseFormReturn } from 'react-hook-form'
import { toast } from 'sonner'
import type { ApiError } from '../lib/apiClient.ts'
import { Button } from './ui/button.tsx'

// fieldByCode: mã lỗi API → ô nhập
interface ApiFormProps<T extends FieldValues> {
  form: UseFormReturn<T>
  onSubmit: (values: T) => unknown
  fieldByCode?: Record<number, Path<T>>
  clearOnError?: Path<T>
  submitLabel?: string
  pendingLabel?: string
  savedMessage?: string
  className?: string
  submitClassName?: string
  children: ReactNode
}

export default function ApiForm<T extends FieldValues>({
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
}: ApiFormProps<T>) {
  const { errors, isSubmitting } = form.formState

  async function submit(values: T) {
    try {
      await onSubmit(values)
      if (savedMessage) toast.success(savedMessage)
    } catch (failure) {
      const { code, message } = failure as ApiError
      const field = code && fieldByCode[code]
      if (field && field === clearOnError) form.setValue(field, '' as PathValue<T, Path<T>>)
      form.setError(field || 'root', { message }, { shouldFocus: true })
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
