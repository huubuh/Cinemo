import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import { openShift } from './counterApi.ts'
import MoneyField, { MONEY_RULES } from './MoneyField.tsx'

export default function OpenShiftForm() {
  const form = useForm<{ openingCash: number | '' }>({ defaultValues: { openingCash: '' } })
  return (
    <ApiForm form={form} onSubmit={openShift} submitLabel="Mở ca" pendingLabel="Đang mở ca…" className="max-w-96">
      <MoneyField
        label="Tiền đầu ca"
        error={form.formState.errors.openingCash}
        {...form.register('openingCash', MONEY_RULES)}
      />
    </ApiForm>
  )
}
