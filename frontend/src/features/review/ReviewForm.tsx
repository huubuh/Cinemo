import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormError from '../../components/FormError.tsx'
import FormField from '../../components/FormField.tsx'
import { type ReviewValues, saveReview } from './reviewApi.ts'
import { Star, STARS } from './Stars.tsx'
import type { MyReview } from './types.ts'

interface ReviewFormProps {
  movieId: string
  review: MyReview | null
  onSaved: () => void
}

export default function ReviewForm({ movieId, review, onSaved }: ReviewFormProps) {
  const form = useForm<ReviewValues>({
    defaultValues: { rating: review?.rating ?? 0, comment: review?.comment ?? '' },
  })
  const { errors } = form.formState
  const rating = form.watch('rating')

  async function handleSave(values: ReviewValues) {
    await saveReview(movieId, values)
    onSaved()
  }

  return (
    <ApiForm form={form} onSubmit={handleSave} submitLabel="Gửi đánh giá" pendingLabel="Đang gửi…" savedMessage="Đã gửi đánh giá">
      <fieldset>
        <legend className="sr-only">Số sao</legend>
        <div className="-ml-1.5 flex">
          {STARS.map((star) => (
            <label key={star} className="cursor-pointer rounded p-1.5 has-focus-visible:outline-2 has-focus-visible:outline-primary">
              <input
                type="radio"
                className="sr-only"
                value={star}
                checked={rating === star}
                aria-label={`${star} sao`}
                {...form.register('rating', { validate: (value) => value > 0 || 'Chọn số sao' })}
                onChange={() => form.setValue('rating', star, { shouldValidate: true })}
              />
              <Star filled={star <= rating} className="size-8 transition-colors" />
            </label>
          ))}
        </div>
        <FormError message={errors.rating?.message} className="mt-2" />
      </fieldset>
      <FormField label="Nhận xét" rows={4} maxLength={1000} {...form.register('comment')} />
    </ApiForm>
  )
}
