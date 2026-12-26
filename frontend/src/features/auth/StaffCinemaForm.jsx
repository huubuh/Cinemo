import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.jsx'
import CinemaSelect from '../cinema/CinemaSelect.jsx'
import { changeCinema } from './accountAdminApi.js'

export default function StaffCinemaForm({ account, onSaved }) {
  const form = useForm({ defaultValues: { cinemaId: account.cinemaId ?? '', version: account.version } })

  async function handleSave(values) {
    await changeCinema(account.id, values)
    onSaved()
  }

  return (
    <ApiForm form={form} onSubmit={handleSave} fieldByCode={{ 1301: 'cinemaId' }} savedMessage="Đã đổi rạp">
      <CinemaSelect control={form.control} />
    </ApiForm>
  )
}
