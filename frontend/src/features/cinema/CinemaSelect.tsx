import { useQuery } from '@tanstack/react-query'
import type { Control, FieldValues, Path } from 'react-hook-form'
import FormSelect from '../../components/FormSelect.tsx'
import { adminCinemasQuery } from './cinemaAdminApi.ts'

export default function CinemaSelect<T extends FieldValues & { cinemaId: string }>({
  control,
}: { control: Control<T> }) {
  const { data: cinemas = [] } = useQuery(adminCinemasQuery)
  return (
    <FormSelect
      control={control}
      name={'cinemaId' as Path<T>}
      label="Rạp"
      placeholder="Chọn rạp"
      rules={{ required: 'Chọn rạp' }}
      options={cinemas.filter(({ active }) => active).map(({ id, name }) => ({ value: id, label: name }))}
    />
  )
}
