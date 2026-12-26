import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import FormSelect from '../../components/FormSelect.tsx'
import { today } from '../../lib/date.ts'
import { toOptions } from '../../lib/format.ts'
import { SCREEN_TYPES, SEAT_OPTIONS } from '../cinema/roomTypes.ts'
import { saveTicketPrice, type TicketPriceValues, WEEKDAYS } from './ticketPriceApi.ts'
import type { TicketPrice } from './types.ts'

interface TicketPriceFormProps {
  price: Partial<TicketPrice> & Pick<TicketPrice, 'cinemaId'>
  onSaved: () => void
}

export default function TicketPriceForm({ price, onSaved }: TicketPriceFormProps) {
  const form = useForm<TicketPriceValues>({
    defaultValues: {
      cinemaId: price.cinemaId,
      screenType: price.screenType ?? 'TWO_D',
      seatType: price.seatType ?? 'STANDARD',
      dayOfWeek: price.dayOfWeek ?? '',
      validFrom: price.validFrom ?? today(),
      validTo: price.validTo ?? '',
      price: price.price ?? '',
      version: price.version,
    },
  })
  const { control, register } = form
  const { errors } = form.formState

  async function handleSave(values: TicketPriceValues) {
    await saveTicketPrice(price.id, values)
    onSaved()
  }

  return (
    <ApiForm form={form} onSubmit={handleSave} savedMessage="Đã lưu giá vé">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormSelect control={control} name="screenType" label="Loại màn hình" options={toOptions(SCREEN_TYPES)} />
        <FormSelect control={control} name="seatType" label="Loại ghế" options={SEAT_OPTIONS} />
        <FormSelect
          control={control}
          name="dayOfWeek"
          label="Thứ"
          allLabel="Mọi ngày"
          options={toOptions(WEEKDAYS)}
        />
        <FormField
          label="Giá vé (₫)"
          type="number"
          min={1}
          error={errors.price}
          {...register('price', {
            required: 'Nhập giá vé',
            min: { value: 1, message: 'Giá vé phải lớn hơn 0' },
            valueAsNumber: true,
          })}
        />
        <FormField
          label="Áp dụng từ"
          type="date"
          error={errors.validFrom}
          {...register('validFrom', { required: 'Chọn ngày bắt đầu', deps: 'validTo' })}
        />
        <FormField
          label="Đến hết"
          type="date"
          error={errors.validTo}
          {...register('validTo', {
            validate: (value, { validFrom }) => !value || value >= validFrom || 'Phải từ ngày bắt đầu trở đi',
          })}
        />
      </div>
    </ApiForm>
  )
}
