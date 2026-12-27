import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import { saveProfile } from './authApi.ts'
import { fullNameRules, phoneRules } from './rules.ts'
import type { User } from './types.ts'

export default function ProfileForm({ user, onSaved }: { user: User; onSaved: () => void }) {
  const form = useForm({ defaultValues: { fullName: user.fullName, phone: user.phone ?? '' } })
  const { errors } = form.formState

  async function handleSave(values: { fullName: string; phone: string }) {
    await saveProfile(values)
    onSaved()
  }

  return (
    <ApiForm form={form} onSubmit={handleSave} fieldByCode={{ 1116: 'phone' }} savedMessage="Đã lưu hồ sơ">
      <FormField
        label="Họ tên"
        autoComplete="name"
        error={errors.fullName}
        {...form.register('fullName', fullNameRules)}
      />
      <FormField
        label="Số điện thoại"
        type="tel"
        autoComplete="tel-national"
        error={errors.phone}
        {...form.register('phone', phoneRules)}
      />
    </ApiForm>
  )
}
