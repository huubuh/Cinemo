import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import CinemaSelect from '../cinema/CinemaSelect.tsx'
import { changeCinema } from './accountAdminApi.ts'
import type { Account } from './types.ts'

export default function StaffCinemaForm({ account, onSaved }: { account: Account; onSaved: () => void }) {
  const form = useForm({ defaultValues: { cinemaId: account.cinemaId ?? '', version: account.version } })

  async function handleSave(values: { cinemaId: string; version: number }) {
    await changeCinema(account.id, values)
    onSaved()
  }

  return (
    <ApiForm form={form} onSubmit={handleSave} fieldByCode={{ 1301: 'cinemaId' }} savedMessage="Đã đổi rạp">
      <CinemaSelect control={form.control} />
    </ApiForm>
  )
}
