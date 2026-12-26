import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import FormSelect from '../../components/FormSelect.tsx'
import UnsavedGuard from '../../components/UnsavedGuard.tsx'
import { AGE_RATINGS } from './AgeBadge.tsx'
import { saveMovie } from './movieAdminApi.ts'
import { categoriesQuery } from './movieApi.ts'
import PosterField from './PosterField.tsx'
import type { Movie, MovieValues } from './types.ts'

const AGE_OPTIONS = Object.entries(AGE_RATINGS).map(([value, description]) => ({
  value,
  label: `${value} – ${description}`,
}))

export default function MovieForm({ movie = {}, onSaved }: { movie?: Partial<Movie>; onSaved: () => void }) {
  const { data: categories = [] } = useQuery(categoriesQuery)
  const form = useForm<MovieValues>({
    defaultValues: {
      title: movie.title ?? '',
      description: movie.description ?? '',
      durationMinutes: movie.durationMinutes ?? '',
      releaseDate: movie.releaseDate ?? '',
      endDate: movie.endDate ?? '',
      director: movie.director ?? '',
      castNames: movie.castNames ?? '',
      language: movie.language ?? '',
      ageRating: movie.ageRating ?? '',
      posterUrl: movie.posterUrl ?? '',
      trailerUrl: movie.trailerUrl ?? '',
      categoryIds: movie.categories?.map((category) => category.id) ?? [],
      version: movie.version,
    },
  })
  const { control, register } = form
  const { errors, isDirty, isSubmitting } = form.formState

  async function handleSave(values: MovieValues) {
    await saveMovie(movie.id, values)
    onSaved()
  }

  return (
    <ApiForm
      form={form}
      onSubmit={handleSave}
      submitLabel="Lưu phim"
      savedMessage="Đã lưu phim"
      submitClassName="sm:self-end"
    >
      <UnsavedGuard when={isDirty && !isSubmitting} />
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[240px_minmax(0,1fr)]">
        <PosterField control={control} />
        <div className="flex flex-col gap-5">
          <FormField
            label="Tên phim"
            maxLength={255}
            error={errors.title}
            {...register('title', { required: 'Tên phim không được để trống' })}
          />
          <div className="grid gap-5 sm:grid-cols-3">
            <FormField
              label="Thời lượng (phút)"
              type="number"
              min={1}
              max={600}
              error={errors.durationMinutes}
              {...register('durationMinutes', {
                required: 'Nhập thời lượng',
                min: { value: 1, message: 'Từ 1 đến 600 phút' },
                max: { value: 600, message: 'Từ 1 đến 600 phút' },
                // Tránh NaN khi ô trống
                setValueAs: (value: string) => value && Number(value),
              })}
            />
            <FormField
              label="Ngày khởi chiếu"
              type="date"
              error={errors.releaseDate}
              {...register('releaseDate', { required: 'Chọn ngày khởi chiếu', deps: 'endDate' })}
            />
            <FormField
              label="Ngày kết thúc"
              type="date"
              error={errors.endDate}
              {...register('endDate', {
                validate: (value, { releaseDate }) =>
                  !value || value >= releaseDate || 'Phải từ ngày khởi chiếu trở đi',
              })}
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormSelect
              control={control}
              name="ageRating"
              label="Phân loại tuổi"
              allLabel="Chưa phân loại"
              options={AGE_OPTIONS}
            />
            <FormField label="Ngôn ngữ" maxLength={100} {...register('language')} />
          </div>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Thể loại</legend>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <label
                  key={category.id}
                  className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-input px-4 transition-colors hover:border-foreground has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
                >
                  <input type="checkbox" className="sr-only" value={category.id} {...register('categoryIds')} />
                  {category.name}
                </label>
              ))}
            </div>
          </fieldset>
          <FormField label="Nội dung" rows={6} maxLength={5000} {...register('description')} />
          <FormField label="Đạo diễn" maxLength={255} {...register('director')} />
          <FormField label="Diễn viên" rows={2} maxLength={2000} {...register('castNames')} />
          <FormField
            label="Link trailer"
            type="url"
            maxLength={1000}
            placeholder="https://"
            error={errors.trailerUrl}
            {...register('trailerUrl', { pattern: { value: /^\s*https:\/\/\S+\s*$/, message: 'Link phải bắt đầu bằng https://' } })}
          />
        </div>
      </div>
    </ApiForm>
  )
}
