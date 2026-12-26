import { useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import BackLink from '../../components/BackLink.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import { adminCinemaQuery, adminLayoutQuery, adminRoomsQuery } from '../../features/cinema/cinemaAdminApi.ts'
import SeatLayoutEditor from '../../features/cinema/SeatLayoutEditor.tsx'
import AdminPage from './AdminPage.tsx'

export default function RoomLayoutPage() {
  const { id = '', roomId = '' } = useParams()
  const navigate = useNavigate()
  const { data: cinema } = useQuery(adminCinemaQuery(id))
  const { data: rooms } = useQuery(adminRoomsQuery(id))
  const query = useQuery(adminLayoutQuery(roomId))
  const cinemaPath = `/admin/cinemas/${id}`

  function handleSaved() {
    toast.success('Đã lưu sơ đồ ghế')
    navigate(cinemaPath)
  }

  return (
    <AdminPage
      title={rooms?.find((room) => room.id === roomId)?.name ?? 'Sơ đồ ghế'}
      back={<BackLink to={cinemaPath}>{cinema?.name ?? 'Rạp'}</BackLink>}
    >
      <QueryContent query={query}>{(layout) => <SeatLayoutEditor layout={layout} onSaved={handleSaved} />}</QueryContent>
    </AdminPage>
  )
}
