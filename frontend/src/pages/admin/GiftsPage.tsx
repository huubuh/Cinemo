import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import QueryContent from '../../components/QueryContent.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { Table, TableActionsHead, TableBody, TableHead, TableHeader } from '../../components/ui/table.tsx'
import { giftsQuery } from '../../features/gift/giftAdminApi.ts'
import GiftForm from '../../features/gift/GiftForm.tsx'
import GiftRow from '../../features/gift/GiftRow.tsx'
import type { Gift } from '../../features/gift/types.ts'
import AdminPage from './AdminPage.tsx'

export default function GiftsPage() {
  const [editing, setEditing] = useState<Partial<Gift> | null>(null)
  const query = useQuery(giftsQuery)

  return (
    <AdminPage
      title="Quà đổi điểm"
      actions={
        <Button type="button" onClick={() => setEditing({})}>
          Thêm quà
        </Button>
      }
    >
      <QueryContent query={query} emptyText="Chưa có quà nào">
        {(gifts) => (
          <Table>
            <TableHeader>
              <TableHead>Quà</TableHead>
              <TableHead className="text-right">Điểm</TableHead>
              <TableHead className="text-right">Còn</TableHead>
              <TableHead className="w-px">Trạng thái</TableHead>
              <TableActionsHead />
            </TableHeader>
            <TableBody>
              {gifts.map((gift) => (
                <GiftRow key={gift.id} gift={gift} onEdit={() => setEditing(gift)} />
              ))}
            </TableBody>
          </Table>
        )}
      </QueryContent>
      {editing && (
        <Dialog title={editing.id ? 'Sửa quà' : 'Thêm quà'} onClose={() => setEditing(null)}>
          <GiftForm gift={editing} onSaved={() => setEditing(null)} />
        </Dialog>
      )}
    </AdminPage>
  )
}
