import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import QueryContent from '../../components/QueryContent.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { Table, TableActionsHead, TableBody, TableHead, TableHeader } from '../../components/ui/table.tsx'
import PromotionForm from '../../features/promotion/PromotionForm.tsx'
import PromotionRow from '../../features/promotion/PromotionRow.tsx'
import { adminPromotionsQuery } from '../../features/promotion/promotionAdminApi.ts'
import type { Promotion } from '../../features/promotion/types.ts'
import AdminPage from './AdminPage.tsx'

export default function PromotionsPage() {
  const [editing, setEditing] = useState<Partial<Promotion> | null>(null)
  const query = useQuery(adminPromotionsQuery)

  return (
    <AdminPage
      title="Ưu đãi"
      actions={
        <Button type="button" onClick={() => setEditing({})}>
          Thêm ưu đãi
        </Button>
      }
    >
      <QueryContent query={query} emptyText="Chưa có ưu đãi nào">
        {(promotions) => (
          <Table>
            <TableHeader>
              <TableHead>Ưu đãi</TableHead>
              <TableHead>Thời gian</TableHead>
              <TableHead className="w-px">Trạng thái</TableHead>
              <TableActionsHead />
            </TableHeader>
            <TableBody>
              {promotions.map((promotion) => (
                <PromotionRow key={promotion.id} promotion={promotion} onEdit={() => setEditing(promotion)} />
              ))}
            </TableBody>
          </Table>
        )}
      </QueryContent>
      {editing && (
        <Dialog title={editing.id ? 'Sửa ưu đãi' : 'Thêm ưu đãi'} onClose={() => setEditing(null)}>
          <PromotionForm promotion={editing} onSaved={() => setEditing(null)} />
        </Dialog>
      )}
    </AdminPage>
  )
}
