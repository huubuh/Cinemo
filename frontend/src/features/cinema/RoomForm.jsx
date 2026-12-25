import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.jsx'
import FormField from '../../components/FormField.jsx'
import FormSelect from '../../components/FormSelect.jsx'
import { toOptions } from '../../lib/format.js'
import { ROOM_STATUSES, saveRoom } from './cinemaAdminApi.js'
import { SCREEN_TYPES } from './roomTypes.js'

export default function RoomForm({ room, onSaved }) {
  const form = useForm({
    defaultValues: {
      name: room.name ?? '',
      screenType: room.screenType ?? 'TWO_D',
      status: room.status,
      version: room.version,
    },
  })
  const { control, register } = form
  const { errors } = form.formState

  return (
    <ApiForm
      form={form}
      onSubmit={async (values) => onSaved(await saveRoom(room, values))}
      fieldByCode={{ 1303: 'name', 1409: 'screenType' }}
      savedMessage="Đã lưu phòng"
    >
      <FormField
        label="Tên phòng"
        maxLength={100}
        error={errors.name}
        {...register('name', { required: 'Tên phòng không được để trống' })}
      />
      <FormSelect control={control} name="screenType" label="Loại màn hình" options={toOptions(SCREEN_TYPES)} />
      {room.id && (
        <FormSelect control={control} name="status" label="Trạng thái" options={toOptions(ROOM_STATUSES)} />
      )}
    </ApiForm>
  )
}
