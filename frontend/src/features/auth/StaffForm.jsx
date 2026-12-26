import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.jsx'
import FormField from '../../components/FormField.jsx'
import CinemaSelect from '../cinema/CinemaSelect.jsx'
import { createStaff } from './accountAdminApi.js'
import { emailRules, fullNameRules, newPasswordRules, PASSWORD_HINT } from './rules.js'

export default function StaffForm({ onSaved }) {
  const form = useForm({ defaultValues: { fullName: '', email: '', password: '', cinemaId: '' } })
  const { control, register } = form
  const { errors } = form.formState

  async function handleSave(values) {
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
