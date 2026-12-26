import { useQuery } from '@tanstack/react-query'
import { useId } from 'react'
import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import { adminCinemasQuery, type CinemaValues, saveCinema } from './cinemaAdminApi.ts'
import type { Cinema } from './types.ts'

interface CinemaFormProps {
  cinema?: Partial<Cinema>
  onSaved: (cinema: Cinema) => void
}

export default function CinemaForm({ cinema = {}, onSaved }: CinemaFormProps) {
  const { data: cinemas = [] } = useQuery(adminCinemasQuery)
  const citiesId = useId()
  const form = useForm({
    defaultValues: {
      name: cinema.name ?? '',
      city: cinema.city ?? '',
      address: cinema.address ?? '',
      phone: cinema.phone ?? '',
      version: cinema.version,
    },
  })
  const { register } = form
  const { errors } = form.formState

  async function handleSave({ phone, ...values }: CinemaValues) {
    onSaved(await saveCinema(cinema.id, { ...values, phone: phone.replaceAll(/\s/g, '') }))
  }

  return (
    <ApiForm form={form} onSubmit={handleSave} savedMessage={cinema.id ? 'Đã lưu rạp' : undefined}>
      <FormField
        label="Tên rạp"
        maxLength={255}
        error={errors.name}
        {...register('name', { required: 'Tên rạp không được để trống' })}
      />
      <FormField
        label="Thành phố"
        maxLength={100}
        list={citiesId}
        error={errors.city}
        {...register('city', { required: 'Thành phố không được để trống' })}
      />
      <datalist id={citiesId}>
        {[...new Set(cinemas.map(({ city }) => city))].map((city) => (
          <option key={city} value={city} />
        ))}
      </datalist>
      <FormField
        label="Địa chỉ"
        rows={2}
        maxLength={1000}
        error={errors.address}
        {...register('address', { required: 'Địa chỉ không được để trống' })}
      />
      <FormField
        label="Số điện thoại"
        type="tel"
        error={errors.phone}
        {...register('phone', { pattern: { value: /^\s*\+?(\s*[0-9]){8,15}\s*$/, message: 'Gồm 8–15 chữ số' } })}
      />
    </ApiForm>
  )
}
