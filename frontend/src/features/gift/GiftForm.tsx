import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import ImageField from '../../components/ImageField.tsx'
import ImageFrame from '../../components/ImageFrame.tsx'
import { type GiftValues, saveGift } from './giftAdminApi.ts'
import type { Gift } from './types.ts'

export default function GiftForm({ gift, onSaved }: { gift: Partial<Gift>; onSaved: () => void }) {
  const form = useForm<GiftValues>({
    defaultValues: {
      name: gift.name ?? '',
      description: gift.description ?? '',
      imageUrl: gift.imageUrl ?? '',
      pointsRequired: gift.pointsRequired ?? '',
      stockQuantity: gift.stockQuantity ?? '',
      version: gift.version,
    },
  })
  const { control, register } = form
  const { errors } = form.formState

  async function handleSave(values: GiftValues) {
    await saveGift(gift.id, values)
    onSaved()
  }

  return (
    <ApiForm form={form} onSubmit={handleSave} savedMessage="Đã lưu quà">
      <ImageField control={control} name="imageUrl" type="GIFT" className="flex flex-wrap items-center gap-3">
        {(url) => <ImageFrame title="Ảnh" url={url} className="size-24 bg-card object-contain" />}
      </ImageField>
      <FormField
        label="Tên quà"
        maxLength={255}
        error={errors.name}
        {...register('name', { required: 'Tên quà không được để trống' })}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Điểm cần đổi"
          type="number"
          min={1}
          error={errors.pointsRequired}
          {...register('pointsRequired', {
            required: 'Nhập số điểm',
            min: { value: 1, message: 'Phải lớn hơn 0' },
            valueAsNumber: true,
          })}
        />
        <FormField
          label="Số lượng còn"
          type="number"
          min={0}
          error={errors.stockQuantity}
          {...register('stockQuantity', {
            required: 'Nhập số lượng',
            min: { value: 0, message: 'Không được âm' },
            valueAsNumber: true,
          })}
        />
      </div>
      <FormField label="Mô tả" rows={2} maxLength={2000} {...register('description')} />
    </ApiForm>
  )
}
