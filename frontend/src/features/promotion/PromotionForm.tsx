import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import ImageField from '../../components/ImageField.tsx'
import ImageFrame from '../../components/ImageFrame.tsx'
import { END_DATE_RULES, START_DATE_RULES, toPeriodValues } from './period.ts'
import { type PromotionValues, savePromotion } from './promotionAdminApi.ts'
import type { Promotion } from './types.ts'

export default function PromotionForm({ promotion, onSaved }: { promotion: Partial<Promotion>; onSaved: () => void }) {
  const form = useForm<PromotionValues>({
    defaultValues: {
      title: promotion.title ?? '',
      description: promotion.description ?? '',
      imageUrl: promotion.imageUrl ?? '',
      ...toPeriodValues(promotion),
      version: promotion.version,
    },
  })
  const { control, register } = form
  const { errors } = form.formState

  async function handleSave(values: PromotionValues) {
    await savePromotion(promotion.id, values)
    onSaved()
  }

  return (
    <ApiForm form={form} onSubmit={handleSave} savedMessage="Đã lưu ưu đãi">
      <ImageField control={control} name="imageUrl" type="PROMOTION" className="flex flex-wrap items-center gap-3">
        {(url) => <ImageFrame title="Ảnh" url={url} className="aspect-3/2 w-48 bg-card" />}
      </ImageField>
      <FormField
        label="Tiêu đề"
        maxLength={255}
        error={errors.title}
        {...register('title', { required: 'Tiêu đề không được để trống' })}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Áp dụng từ"
          type="date"
          error={errors.startDate}
          {...register('startDate', START_DATE_RULES)}
        />
        <FormField
          label="Đến hết"
          type="date"
          error={errors.endDate}
          {...register('endDate', END_DATE_RULES)}
        />
      </div>
      <FormField label="Nội dung" rows={5} maxLength={5000} {...register('description')} />
    </ApiForm>
  )
}
