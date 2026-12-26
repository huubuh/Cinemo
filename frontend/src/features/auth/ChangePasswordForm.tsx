import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import { changePassword } from './authApi.ts'
import ForgotPasswordLink from './ForgotPasswordLink.tsx'
import { newPasswordRules, PASSWORD_HINT } from './rules.ts'

export default function ChangePasswordForm({ email }: { email?: string }) {
  const form = useForm({ defaultValues: { currentPassword: '', newPassword: '' } })
  const { errors } = form.formState

  async function handleChange(values: { currentPassword: string; newPassword: string }) {
    await changePassword(values)
    toast.success('Đã đổi mật khẩu, mời đăng nhập lại')
  }

  return (
    <ApiForm
      form={form}
      onSubmit={handleChange}
      fieldByCode={{ 1105: 'currentPassword', 1106: 'newPassword', 1109: 'newPassword' }}
      submitLabel="Lưu mật khẩu mới"
    >
      <FormField
        label="Mật khẩu hiện tại"
        type="password"
        autoComplete="current-password"
        action={<ForgotPasswordLink state={{ email }} />}
        error={errors.currentPassword}
        {...form.register('currentPassword', { required: 'Mật khẩu hiện tại không được để trống' })}
      />
      <FormField
        label="Mật khẩu mới"
        type="password"
        autoComplete="new-password"
        hint={PASSWORD_HINT}
        error={errors.newPassword}
        {...form.register('newPassword', newPasswordRules)}
      />
    </ApiForm>
  )
}
