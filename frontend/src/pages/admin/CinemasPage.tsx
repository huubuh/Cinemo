import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import QueryContent from '../../components/QueryContent.tsx'
import StatusBadge from '../../components/StatusBadge.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowAction } from '../../components/ui/table.tsx'
import { adminCinemasQuery } from '../../features/cinema/cinemaAdminApi.ts'
import CinemaForm from '../../features/cinema/CinemaForm.tsx'
import AdminPage from './AdminPage.tsx'

export default function CinemasPage() {
  const [creating, setCreating] = useState(false)
  const navigate = useNavigate()
  const query = useQuery(adminCinemasQuery)

  return (
    <AdminPage
      title="Rạp"
      actions={
        <Button type="button" onClick={() => setCreating(true)}>
          Thêm rạp
        </Button>
      }
    >
      <QueryContent query={query} emptyText="Chưa có rạp nào">
        {(cinemas) => (
          <Table>
            <TableHeader>
              <TableHead>Rạp</TableHead>
              <TableHead>Thành phố</TableHead>
              <TableHead>Địa chỉ</TableHead>
              <TableHead>Trạng thái</TableHead>
            </TableHeader>
            <TableBody>
              {cinemas.map((cinema) => (
                <TableRow key={cinema.id}>
                  <TableCell className="wrap-anywhere">
                    <TableRowAction asChild>
                      <Link to={`/admin/cinemas/${cinema.id}`}>{cinema.name}</Link>
                    </TableRowAction>
                  </TableCell>
                  <TableCell>{cinema.city}</TableCell>
                  <TableCell className="text-muted-foreground wrap-anywhere">{cinema.address}</TableCell>
                  <TableCell>
                    <StatusBadge tone={cinema.active ? 'success' : 'destructive'}>
                      {cinema.active ? 'Đang hoạt động' : 'Ngừng hoạt động'}
                    </StatusBadge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </QueryContent>
      {creating && (
        <Dialog title="Thêm rạp" onClose={() => setCreating(false)}>
          <CinemaForm onSaved={(cinema) => navigate(`/admin/cinemas/${cinema.id}`)} />
        </Dialog>
      )}
    </AdminPage>
  )
}
