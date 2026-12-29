import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import type { Booking } from '../booking/types.ts'
import { refundOrder } from './counterApi.ts'
import { payBackText } from './payment.ts'

interface RefundFormProps {
  order: Booking
  onRefunded?: (order: Booking) => void
}

export default function RefundForm({ order, onRefunded }: RefundFormProps) {
  const form = useForm({ defaultValues: { reason: '' } })
  return (
    <ApiForm
      form={form}
      onSubmit={({ reason }) => refundOrder(order, reason).then(onRefunded)}
      submitLabel="Hủy đơn"
      pendingLabel="Đang hủy…"
    >
      <p>{payBackText(order)}</p>
      <FormField
        label="Lý do hủy"
        rows={2}
        maxLength={500}
        error={form.formState.errors.reason}
        {...form.register('reason', { validate: (value) => value.trim() !== '' || 'Nhập lý do hủy' })}
      />
    </ApiForm>
  )
}
