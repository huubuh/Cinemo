import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import { closeShift } from './counterApi.ts'
import MoneyField, { MONEY_RULES } from './MoneyField.tsx'
import type { Shift } from './types.ts'

interface CloseShiftValues {
  closingCash: number | ''
  report: string
}

export default function CloseShiftForm({ onClosed }: { onClosed: (shift: Shift) => void }) {
  const form = useForm<CloseShiftValues>({ defaultValues: { closingCash: '', report: '' } })
  const { errors } = form.formState
  return (
    <ApiForm
      form={form}
      onSubmit={async (values) => onClosed(await closeShift(values))}
      submitLabel="Đóng ca"
      pendingLabel="Đang đóng ca…"
    >
      <MoneyField
        label="Tiền mặt đếm được"
        error={errors.closingCash}
        {...form.register('closingCash', MONEY_RULES)}
      />
      <FormField label="Ghi chú" rows={3} maxLength={5000} error={errors.report} {...form.register('report')} />
    </ApiForm>
  )
}
