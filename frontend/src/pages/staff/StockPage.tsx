import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import ApiForm from '../../components/ApiForm.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import { Input } from '../../components/ui/input.tsx'
import { profileQuery } from '../../features/auth/authApi.ts'
import { saleProductsQuery } from '../../features/cinema/cinemaApi.ts'
import type { SaleProduct } from '../../features/cinema/types.ts'
import { importStock } from '../../features/counter/counterApi.ts'
import StaffPage from './StaffPage.tsx'

const MAX_IMPORT = 10_000

export default function StockPage() {
  const profile = useQuery(profileQuery)
  const cinemaId = profile.data?.cinemaId
  const products = useQuery({ ...saleProductsQuery(cinemaId ?? ''), enabled: Boolean(cinemaId) })
  return (
    <StaffPage title="Nhập hàng" className="max-w-152">
      <QueryContent query={profile}>
        {() =>
          cinemaId ? (
            <QueryContent query={products} emptyText="Rạp chưa bán bắp nước">
              {(items) => <ImportForm products={items} />}
            </QueryContent>
          ) : (
            <p>Tài khoản chưa được gán rạp</p>
          )
        }
      </QueryContent>
    </StaffPage>
  )
}

function ImportForm({ products }: { products: SaleProduct[] }) {
  const form = useForm<Record<string, string>>()
  const { errors } = form.formState

  async function handleImport(values: Record<string, string>) {
    const added = Object.entries(values).filter(([, value]) => value)
    if (added.length === 0) throw new Error('Nhập số lượng cho ít nhất một món')
    await importStock(Object.fromEntries(added.map(([id, value]) => [id, Number(value)])))
    form.reset()
  }

  return (
    <ApiForm form={form} onSubmit={handleImport} submitLabel="Nhập hàng" savedMessage="Đã nhập hàng">
      <ul className="rounded bg-card px-4 sm:px-6">
        {products.map((product) => (
          <li key={product.id} className="flex items-center gap-4 border-t border-border py-4 first:border-t-0">
            <div className="min-w-0 flex-1">
              <p className="font-semibold wrap-anywhere">{product.name}</p>
              <p className="text-sm tabular-nums text-muted-foreground">Còn {product.stockQuantity}</p>
              {errors[product.id] && (
                <p id={`${product.id}-error`} className="text-sm text-destructive">
                  {errors[product.id]?.message}
                </p>
              )}
            </div>
            <Input
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_IMPORT}
              className="w-28 text-right tabular-nums"
              placeholder="0"
              aria-label={`Số lượng nhập ${product.name}`}
              aria-invalid={Boolean(errors[product.id])}
              aria-describedby={errors[product.id] && `${product.id}-error`}
              {...form.register(product.id, {
                validate: (value) =>
                  !value ||
                  (Number.isInteger(Number(value)) && Number(value) > 0 && Number(value) <= MAX_IMPORT) ||
                  'Nhập số nguyên từ 1 đến 10.000',
              })}
            />
          </li>
        ))}
      </ul>
    </ApiForm>
  )
}
