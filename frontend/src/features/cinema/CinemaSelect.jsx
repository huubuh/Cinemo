import { useQuery } from '@tanstack/react-query'
import FormSelect from '../../components/FormSelect.jsx'
import { adminCinemasQuery } from './cinemaAdminApi.js'

export default function CinemaSelect({ control }) {
  const { data: cinemas = [] } = useQuery(adminCinemasQuery)
  return (
    <FormSelect
      control={control}
      name="cinemaId"
      label="Rạp"
      placeholder="Chọn rạp"
      rules={{ required: 'Chọn rạp' }}
      options={cinemas.filter(({ active }) => active).map(({ id, name }) => ({ value: id, label: name }))}
    />
  )
}
