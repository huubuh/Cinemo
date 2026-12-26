import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import QueryContent from '../../components/QueryContent.tsx'
import TextLink from '../../components/TextLink.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { Table, TableBody, TableHead, TableHeader } from '../../components/ui/table.tsx'
import { productsQuery, stockQuery } from './productAdminApi.ts'
import StockForm from './StockForm.tsx'
import StockRow from './StockRow.tsx'
import type { Product, Stock } from './types.ts'

export default function ProductStock({ cinemaId }: { cinemaId: string }) {
  const [editing, setEditing] = useState<{ product: Product; stock?: Stock } | null>(null)
  const products = useQuery(productsQuery)
  const stocks = useQuery(stockQuery(cinemaId))
  const onSale = products.data?.filter(({ active }) => active) ?? []

  return (
    <section>
      <h2 className="mb-4 font-sans text-xl font-semibold">Tồn kho bắp nước</h2>
      <QueryContent<unknown> query={products.data ? stocks : products}>
        {() =>
          onSale.length === 0 ? (
            <TextLink to="/admin/products">Thêm sản phẩm trước</TextLink>
          ) : (
            <Table>
              <TableHeader>
                <TableHead>Sản phẩm</TableHead>
                <TableHead className="text-right">Số lượng</TableHead>
                <TableHead>Trạng thái</TableHead>
              </TableHeader>
              <TableBody>
                {onSale.map((product) => {
                  const stock = stocks.data?.find((item) => item.productId === product.id)
                  return (
                    <StockRow
                      key={product.id}
                      product={product}
                      stock={stock}
                      onEdit={() => setEditing({ product, stock })}
                    />
                  )
                })}
              </TableBody>
            </Table>
          )
        }
      </QueryContent>
      {editing && (
        <Dialog title={editing.product.name} onClose={() => setEditing(null)}>
          <StockForm cinemaId={cinemaId} {...editing} onSaved={() => setEditing(null)} />
        </Dialog>
      )}
    </section>
  )
}
