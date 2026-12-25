import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import ConfirmButton from '../../components/ConfirmButton.jsx'
import QueryContent from '../../components/QueryContent.jsx'
import { Button } from '../../components/ui/button.jsx'
import { Dialog } from '../../components/ui/dialog.jsx'
import CategoryForm from '../../features/movie/CategoryForm.jsx'
import { deleteCategory } from '../../features/movie/movieAdminApi.js'
import { categoriesQuery } from '../../features/movie/movieApi.js'
import AdminPage from './AdminPage.jsx'

export default function CategoriesPage() {
  const [editing, setEditing] = useState(null)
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
          <ul>
            {categories.map((category) => (
              <li
                key={category.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border py-2"
              >
                <div className="wrap-anywhere lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-4">
                  <p className="font-semibold">{category.name}</p>
                  <p className="text-muted-foreground">{category.description}</p>
                </div>
                <div className="flex">
                  <Button type="button" variant="ghost" size="sm" onClick={() => setEditing(category)}>
                    Sửa
                  </Button>
                  <ConfirmButton
                    size="sm"
                    title={`Xóa thể loại ${category.name}?`}
                    label="Xóa"
                    pendingLabel="Đang xóa…"
                    action={() => deleteCategory(category.id)}
                  />
                </div>
              </li>
            ))}
          </ul>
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
