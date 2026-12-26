import { useQuery } from '@tanstack/react-query'
import { ArmchairIcon } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import QueryContent from '../../components/QueryContent.tsx'
import StatusBadge from '../../components/StatusBadge.tsx'
import type { Tone } from '../../components/StatusBadge.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { Table, TableActionsCell, TableActionsHead, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowAction } from '../../components/ui/table.tsx'
import { adminRoomsQuery, ROOM_STATUSES } from './cinemaAdminApi.ts'
import RoomForm from './RoomForm.tsx'
import { SCREEN_TYPES } from './roomTypes.ts'
import type { Room, RoomStatus } from './types.ts'

const STATUS_TONES: Partial<Record<RoomStatus, Tone>> = { AVAILABLE: 'success', CLOSED: 'destructive' }

export default function RoomList({ cinemaId }: { cinemaId: string }) {
  const [editing, setEditing] = useState<Partial<Room> | null>(null)
  const navigate = useNavigate()
  const query = useQuery(adminRoomsQuery(cinemaId))

  function handleSaved(room: Room) {
    setEditing(null)
    if (room.totalRows === 0) navigate(layoutPath(room))
  }

  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-sans text-xl font-semibold">Phòng chiếu</h2>
        <Button type="button" variant="outline" size="sm" onClick={() => setEditing({ cinemaId })}>
          Thêm phòng
        </Button>
      </div>
      <QueryContent query={query} emptyText="Rạp này chưa có phòng">
        {(rooms) => (
          <Table>
            <TableHeader>
              <TableHead>Phòng</TableHead>
              <TableHead>Màn hình</TableHead>
              <TableHead>Sơ đồ</TableHead>
              <TableHead className="w-px">Trạng thái</TableHead>
              <TableActionsHead />
            </TableHeader>
            <TableBody>
              {rooms.map((room) => (
                <TableRow key={room.id}>
                  <TableCell className="wrap-anywhere">
                    <TableRowAction onClick={() => setEditing(room)}>{room.name}</TableRowAction>
                  </TableCell>
                  <TableCell>{SCREEN_TYPES[room.screenType]}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {room.totalRows > 0 ? `${room.totalRows} hàng, ${room.totalColumns} cột` : 'Chưa có sơ đồ ghế'}
                  </TableCell>
                  <TableCell>
                    <StatusBadge tone={STATUS_TONES[room.status] ?? 'muted'}>{ROOM_STATUSES[room.status]}</StatusBadge>
                  </TableCell>
                  <TableActionsCell>
                    <Button asChild variant="ghost" size="icon">
                      <Link to={layoutPath(room)} aria-label="Sơ đồ ghế" title="Sơ đồ ghế">
                        <ArmchairIcon />
                      </Link>
                    </Button>
                  </TableActionsCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </QueryContent>
      {editing && (
        <Dialog title={editing.id ? `Sửa ${editing.name}` : 'Thêm phòng'} onClose={() => setEditing(null)}>
          <RoomForm room={editing} onSaved={handleSaved} />
        </Dialog>
      )}
    </section>
  )
}

const layoutPath = (room: Room) => `/admin/cinemas/${room.cinemaId}/rooms/${room.id}`
