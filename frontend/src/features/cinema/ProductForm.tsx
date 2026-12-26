import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import FormField from '../../components/FormField.tsx'
import FormSelect from '../../components/FormSelect.tsx'
import ImageField from '../../components/ImageField.tsx'
import ImageFrame from '../../components/ImageFrame.tsx'
import { toOptions } from '../../lib/format.ts'
import { PRODUCT_TYPES, type ProductValues, saveProduct } from './productAdminApi.ts'
import type { Product } from './types.ts'

export default function ProductForm({ product, onSaved }: { product: Partial<Product>; onSaved: () => void }) {
  const form = useForm<ProductValues>({
    defaultValues: {
      name: product.name ?? '',
      description: product.description ?? '',
      type: product.type ?? 'POPCORN',
      price: product.price ?? '',
      imageUrl: product.imageUrl ?? '',
      version: product.version,
    },
  })
  const { control, register } = form
  const { errors } = form.formState

  async function handleSave(values: ProductValues) {
    await saveProduct(product.id, values)
    onSaved()
  }

  return (
    <ApiForm form={form} onSubmit={handleSave} savedMessage="Đã lưu sản phẩm">
      <ImageField control={control} name="imageUrl" type="PRODUCT" className="flex flex-wrap items-center gap-3">
        {(url) => <ImageFrame title="Ảnh" url={url} className="size-24 bg-card object-contain" />}
      </ImageField>
      <FormField
        label="Tên sản phẩm"
        maxLength={255}
        error={errors.name}
        {...register('name', { required: 'Tên sản phẩm không được để trống' })}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormSelect control={control} name="type" label="Loại" options={toOptions(PRODUCT_TYPES)} />
        <FormField
          label="Giá (₫)"
          type="number"
          min={1}
          error={errors.price}
          {...register('price', {
            required: 'Nhập giá',
            min: { value: 1, message: 'Giá phải lớn hơn 0' },
            valueAsNumber: true,
          })}
        />
      </div>
      <FormField label="Mô tả" rows={2} maxLength={2000} {...register('description')} />
    </ApiForm>
  )
}
