import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import FormSelect from '../../components/FormSelect.tsx'
import { toOptions } from '../../lib/format.ts'
import { SALE_STATUSES, saveStock } from './productAdminApi.ts'
import type { Product, Stock } from './types.ts'

interface StockFormValues {
  stockQuantity: number | ''
  active: string
}

interface StockFormProps {
  cinemaId: string
  product: Product
  stock?: Stock
  onSaved: () => void
}

export default function StockForm({ cinemaId, product, stock, onSaved }: StockFormProps) {
  const form = useForm<StockFormValues>({
    defaultValues: { stockQuantity: stock?.stockQuantity ?? '', active: String(stock?.active ?? true) },
  })

  async function handleSave({ stockQuantity, active }: StockFormValues) {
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
          validate: (value) => (Number.isInteger(value) && Number(value) >= 0) || 'Nhập số nguyên từ 0 trở lên',
        })}
      />
      <FormSelect control={form.control} name="active" label="Trạng thái" options={toOptions(SALE_STATUSES)} />
    </ApiForm>
  )
}
