import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import FormField from '../../components/FormField.jsx'
import { changePassword } from './authApi.js'
import AuthForm from './AuthForm.jsx'
import ForgotPasswordLink from './ForgotPasswordLink.jsx'
import { newPasswordRules, PASSWORD_HINT } from './rules.js'

export default function ChangePasswordForm({ email }) {
  const form = useForm({ defaultValues: { currentPassword: '', newPassword: '' } })
  const { errors } = form.formState

  async function handleChange(values) {
    await changePassword(values)
    toast.success('Đã đổi mật khẩu, mời đăng nhập lại')
  }

  return (
    <AuthForm
      form={form}
      onSubmit={handleChange}
      fieldByCode={{ 1105: 'currentPassword', 1106: 'newPassword', 1109: 'newPassword' }}
      submitLabel="Lưu mật khẩu mới"
      pendingLabel="Đang lưu…"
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
    </AuthForm>
  )
}
