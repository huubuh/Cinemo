import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import QueryContent from '../../components/QueryContent.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { adminRoomsQuery, ROOM_STATUSES } from './cinemaAdminApi.ts'
import RoomForm from './RoomForm.tsx'
import { SCREEN_TYPES } from './roomTypes.ts'
import type { Room } from './types.ts'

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
          <ul>
            {rooms.map((room) => (
              <li
                key={room.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border py-2"
              >
                <div className="wrap-anywhere lg:grid lg:grid-cols-[minmax(0,1fr)_72px_180px_120px] lg:gap-4">
                  <p className="font-semibold">{room.name}</p>
                  <p>{SCREEN_TYPES[room.screenType]}</p>
                  <p className="text-muted-foreground">
                    {room.totalRows > 0 ? `${room.totalRows} hàng, ${room.totalColumns} cột` : 'Chưa có sơ đồ ghế'}
                  </p>
                  <p className="text-muted-foreground">{ROOM_STATUSES[room.status]}</p>
                </div>
                <div className="flex max-sm:flex-col">
                  <Button asChild variant="ghost" size="sm">
                    <Link to={layoutPath(room)}>Sơ đồ ghế</Link>
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={() => setEditing(room)}>
                    Sửa
                  </Button>
                </div>
              </li>
            ))}
          </ul>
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
