import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.jsx'
import FormField from '../../components/FormField.jsx'
import FormSelect from '../../components/FormSelect.jsx'
import { toOptions } from '../../lib/format.js'
import { SALE_STATUSES, saveStock } from './productAdminApi.js'

export default function StockForm({ cinemaId, product, stock, onSaved }) {
  const form = useForm({
    defaultValues: { stockQuantity: stock?.stockQuantity ?? '', active: String(stock?.active ?? true) },
  })

  async function handleSave({ stockQuantity, active }) {
    await saveStock(cinemaId, product.id, { stockQuantity, active: active === 'true', version: stock?.version })
    onSaved()
  }

  return (
    <ApiForm form={form} onSubmit={handleSave} savedMessage="Đã lưu tồn kho">
      <FormField
        label="Số lượng tồn"
        type="number"
        min={0}
        error={form.formState.errors.stockQuantity}
        {...form.register('stockQuantity', {
          valueAsNumber: true,
          validate: (value) => (Number.isInteger(value) && value >= 0) || 'Nhập số nguyên từ 0 trở lên',
        })}
      />
      <FormSelect control={form.control} name="active" label="Trạng thái" options={toOptions(SALE_STATUSES)} />
    </ApiForm>
  )
}
