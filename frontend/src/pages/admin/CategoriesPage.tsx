import { useQuery } from '@tanstack/react-query'
import { Trash2Icon } from 'lucide-react'
import { useState } from 'react'
import ConfirmButton from '../../components/ConfirmButton.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { Table, TableActionsCell, TableActionsHead, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowAction } from '../../components/ui/table.tsx'
import CategoryForm from '../../features/movie/CategoryForm.tsx'
import { deleteCategory } from '../../features/movie/movieAdminApi.ts'
import { categoriesQuery } from '../../features/movie/movieApi.ts'
import type { Category } from '../../features/movie/types.ts'
import AdminPage from './AdminPage.tsx'

export default function CategoriesPage() {
  const [editing, setEditing] = useState<Partial<Category> | null>(null)
  const query = useQuery(categoriesQuery)

  return (
    <AdminPage
      title="Thể loại"
      actions={
        <Button type="button" onClick={() => setEditing({})}>
          Thêm thể loại
        </Button>
      }
    >
      <QueryContent query={query} emptyText="Chưa có thể loại nào">
        {(categories) => (
          <Table>
            <TableHeader>
              <TableHead>Thể loại</TableHead>
              <TableHead>Mô tả</TableHead>
              <TableActionsHead />
            </TableHeader>
            <TableBody>
              {categories.map((category) => (
                <TableRow key={category.id}>
                  <TableCell className="wrap-anywhere">
                    <TableRowAction onClick={() => setEditing(category)}>{category.name}</TableRowAction>
                  </TableCell>
                  <TableCell className="text-muted-foreground wrap-anywhere">{category.description}</TableCell>
                  <TableActionsCell>
                    <ConfirmButton
                      icon={Trash2Icon}
                      title={`Xóa thể loại ${category.name}?`}
                      label="Xóa"
                      action={() => deleteCategory(category.id)}
                    />
                  </TableActionsCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </QueryContent>
      {editing && (
        <Dialog title={editing.id ? 'Sửa thể loại' : 'Thêm thể loại'} onClose={() => setEditing(null)}>
          <CategoryForm category={editing} onSaved={() => setEditing(null)} />
        </Dialog>
      )}
    </AdminPage>
  )
}
