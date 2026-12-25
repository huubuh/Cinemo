import { XIcon } from 'lucide-react'
import { toast } from 'sonner'
import ApiForm from '../../components/ApiForm.jsx'
import FormField from '../../components/FormField.jsx'
import FormSelect from '../../components/FormSelect.jsx'
import { Button } from '../../components/ui/button.jsx'
import { formatTime } from '../../lib/date.js'
import { createShowtimes } from './showtimeAdminApi.js'
import { roomLabel } from './showtimeApi.js'

export default function ShowtimeForm({ drafting, movies, rooms, onClose }) {
  const { form, drafts, draftsOf, lastEnd, nextStart, addNextStart } = drafting
  const { control, register } = form
  const { errors } = form.formState
  const clash = drafts.find(({ problem }) => problem)
  const isFull = nextStart === null && drafts.length === 0
  const endHint = lastEnd && `Kết thúc lúc ${formatTime(lastEnd)}`

  async function handleSave() {
    const results = await createShowtimes(
      drafts.map(({ movieId, roomId, startsAt }) => ({ movieId, roomId, startsAt: new Date(startsAt).toISOString() })),
    )
    const failed = drafts.filter((_, index) => results[index].status === 'rejected')
    if (failed.length < drafts.length) toast.success(`Đã thêm ${drafts.length - failed.length} suất chiếu`)
    if (failed.length === 0) return form.reset({ ...form.getValues(), times: '' }, { keepDefaultValues: true })
    form.setValue('times', failed.map(({ text }) => text).join(', '))
    throw results.find(({ status }) => status === 'rejected').reason
  }

  return (
    <section className="relative mt-6 animate-rise rounded border border-border bg-card p-4 xl:sticky xl:bottom-4 xl:z-2 xl:pr-18">
      <h2 className="mb-6 font-sans text-base font-semibold xl:sr-only">Thêm suất chiếu</h2>
      <ApiForm
        form={form}
        onSubmit={handleSave}
        fieldByCode={{ 1402: 'times', 1403: 'movieId', 1404: 'roomId' }}
        submitLabel={drafts.length > 1 ? `Thêm ${drafts.length} suất` : 'Thêm suất'}
        pendingLabel="Đang thêm…"
        className="sm:grid sm:grid-flow-dense sm:grid-cols-2 sm:items-start sm:gap-4 xl:grid-cols-[minmax(0,2fr)_160px_minmax(0,3fr)_160px]"
        submitClassName="sm:mt-7"
      >
        <FormSelect
          autoFocus
          control={control}
          name="movieId"
          label="Phim"
          placeholder="Chọn phim"
          rules={{ validate: (id) => movies.some((movie) => movie.id === id) || 'Chọn phim', deps: 'times' }}
          options={movies.map(({ id, title }) => ({ value: id, label: title }))}
        />
        <FormSelect
          control={control}
          name="roomId"
          label="Phòng"
          placeholder="Chọn phòng"
          rules={{ required: 'Chọn phòng', deps: 'times' }}
          options={rooms.map((room) => ({
            value: room.id,
            label: roomLabel({ roomName: room.name, screenType: room.screenType }),
          }))}
        />
        <FormField
          label="Giờ bắt đầu"
          error={!isFull && (errors.times ?? (clash && { message: clash.problem }))}
          hint={isFull ? 'Phòng không còn giờ trống đủ cho phim này' : endHint}
          className="pr-28"
          placeholder="19:30, 22:00"
          autoComplete="off"
          {...register('times', {
            validate: (_, values) => {
              const list = draftsOf(values)
              return list.length > 0 ? list.find(({ problem }) => problem)?.problem : 'Nhập giờ bắt đầu'
            },
          })}
        >
          {nextStart && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute top-0.5 right-0.5 tabular-nums"
              aria-label={`Thêm giờ trống kế tiếp ${formatTime(nextStart)}`}
              onClick={addNextStart}
            >
              + {formatTime(nextStart)}
            </Button>
          )}
        </FormField>
      </ApiForm>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="absolute top-2 right-2 xl:top-11.5 xl:right-4"
        aria-label="Đóng"
        onClick={onClose}
      >
        <XIcon />
      </Button>
    </section>
  )
}
