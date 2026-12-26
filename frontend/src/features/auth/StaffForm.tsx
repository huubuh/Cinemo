import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import CinemaSelect from '../cinema/CinemaSelect.tsx'
import { createStaff } from './accountAdminApi.ts'
import { emailRules, fullNameRules, newPasswordRules, PASSWORD_HINT } from './rules.ts'

export default function StaffForm({ onSaved }: { onSaved: () => void }) {
  const form = useForm({ defaultValues: { fullName: '', email: '', password: '', cinemaId: '' } })
  const { control, register } = form
  const { errors } = form.formState

  async function handleSave(values: Parameters<typeof createStaff>[0]) {
    await createStaff(values)
    onSaved()
  }

  return (
    <ApiForm
      form={form}
      onSubmit={handleSave}
      fieldByCode={{ 1002: 'email', 1109: 'password', 1301: 'cinemaId' }}
      savedMessage="Đã thêm nhân viên"
    >
      <FormField label="Họ tên" autoComplete="off" error={errors.fullName} {...register('fullName', fullNameRules)} />
      <FormField label="Email" type="email" autoComplete="off" error={errors.email} {...register('email', emailRules)} />
      <FormField
        label="Mật khẩu"
        type="password"
        autoComplete="new-password"
        hint={PASSWORD_HINT}
        error={errors.password}
        {...register('password', newPasswordRules)}
      />
      <CinemaSelect control={control} />
    </ApiForm>
  )
}
