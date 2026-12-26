import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import QueryContent from '../../components/QueryContent.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { Table, TableActionsHead, TableBody, TableHead, TableHeader } from '../../components/ui/table.tsx'
import { productsQuery } from '../../features/cinema/productAdminApi.ts'
import ProductForm from '../../features/cinema/ProductForm.tsx'
import ProductRow from '../../features/cinema/ProductRow.tsx'
import type { Product } from '../../features/cinema/types.ts'
import AdminPage from './AdminPage.tsx'

export default function ProductsPage() {
  const [editing, setEditing] = useState<Partial<Product> | null>(null)
  const query = useQuery(productsQuery)

  return (
    <AdminPage
      title="Bắp nước"
      actions={
        <Button type="button" onClick={() => setEditing({})}>
          Thêm sản phẩm
        </Button>
      }
    >
      <QueryContent query={query} emptyText="Chưa có sản phẩm nào">
        {(products) => (
          <Table>
            <TableHeader>
              <TableHead>Sản phẩm</TableHead>
              <TableHead>Loại</TableHead>
              <TableHead className="text-right">Giá</TableHead>
              <TableHead className="w-px">Trạng thái</TableHead>
              <TableActionsHead />
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <ProductRow key={product.id} product={product} onEdit={() => setEditing(product)} />
              ))}
            </TableBody>
          </Table>
        )}
      </QueryContent>
      {editing && (
        <Dialog title={editing.id ? 'Sửa sản phẩm' : 'Thêm sản phẩm'} onClose={() => setEditing(null)}>
          <ProductForm product={editing} onSaved={() => setEditing(null)} />
        </Dialog>
      )}
    </AdminPage>
  )
}
