import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import { saveCategory } from './movieAdminApi.ts'
import type { Category } from './types.ts'

export default function CategoryForm({ category, onSaved }: { category: Partial<Category>; onSaved: () => void }) {
  const form = useForm({ defaultValues: { name: category.name ?? '', description: category.description ?? '' } })
  const { errors } = form.formState

  async function handleSave(values: { name: string; description: string }) {
    await saveCategory(category.id, values)
    onSaved()
  }

  return (
    <ApiForm form={form} onSubmit={handleSave} fieldByCode={{ 1203: 'name' }} savedMessage="Đã lưu thể loại">
      <FormField
        label="Tên thể loại"
        maxLength={100}
        error={errors.name}
        {...form.register('name', { required: 'Tên thể loại không được để trống' })}
      />
      <FormField label="Mô tả" rows={3} maxLength={1000} {...form.register('description')} />
    </ApiForm>
  )
}
