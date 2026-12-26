import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import QueryContent from '../../components/QueryContent.jsx'
import TextLink from '../../components/TextLink.jsx'
import { Dialog } from '../../components/ui/dialog.jsx'
import { Table, TableBody, TableHead, TableHeader } from '../../components/ui/table.jsx'
import { productsQuery, stockQuery } from './productAdminApi.js'
import StockForm from './StockForm.jsx'
import StockRow from './StockRow.jsx'

export default function ProductStock({ cinemaId }) {
  const [editing, setEditing] = useState(null)
  const products = useQuery(productsQuery)
  const stocks = useQuery(stockQuery(cinemaId))
  const waiting = [products, stocks].find((query) => !query.data)
  const onSale = products.data?.filter(({ active }) => active)

  return (
    <section>
      <h2 className="mb-4 font-sans text-xl font-semibold">Tồn kho bắp nước</h2>
      <QueryContent query={waiting ?? products}>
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
                  const stock = stocks.data.find((item) => item.productId === product.id)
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
