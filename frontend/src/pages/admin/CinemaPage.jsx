import { useMutation, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { toast } from 'sonner'
import BackLink from '../../components/BackLink.jsx'
import ConfirmButton from '../../components/ConfirmButton.jsx'
import QueryContent from '../../components/QueryContent.jsx'
import { Button } from '../../components/ui/button.jsx'
import { Dialog } from '../../components/ui/dialog.jsx'
import { adminCinemaQuery, toggleCinema } from '../../features/cinema/cinemaAdminApi.js'
import CinemaForm from '../../features/cinema/CinemaForm.jsx'
import ProductStock from '../../features/cinema/ProductStock.jsx'
import RoomList from '../../features/cinema/RoomList.jsx'
import TicketPrices from '../../features/showtime/TicketPrices.jsx'
import AdminPage from './AdminPage.jsx'

export default function CinemaPage() {
  const { id } = useParams()
  const [editing, setEditing] = useState(false)
  const query = useQuery(adminCinemaQuery(id))
  const cinema = query.data
  const { mutate, isPending } = useMutation({
    mutationFn: () => toggleCinema(cinema),
    onError: (error) => toast.error(error.message),
  })

  return (
    <AdminPage
      title={cinema?.name ?? 'Rạp'}
      back={<BackLink to="/admin/cinemas">Rạp</BackLink>}
      actions={
        cinema && (
          <>
            {cinema.active ? (
              <ConfirmButton
                title={`Tạm ngừng ${cinema.name}?`}
                description="Khách sẽ không thấy rạp và không đặt được các suất sắp tới. Vé đã bán không tự hủy."
                label="Tạm ngừng rạp"
                pendingLabel="Đang tạm ngừng…"
                action={() => toggleCinema(cinema)}
              />
            ) : (
              <Button type="button" variant="ghost" disabled={isPending} onClick={() => mutate()}>
                Mở lại rạp
              </Button>
            )}
            <Button type="button" variant="outline" onClick={() => setEditing(true)}>
              Sửa
            </Button>
          </>
        )
      }
    >
      <QueryContent query={query}>
        {() => (
          <div className="flex flex-col gap-12">
            <div className="-mt-6 text-muted-foreground">
              <p className={cinema.active ? 'text-foreground' : 'text-destructive'}>
                {cinema.active ? 'Đang hoạt động' : 'Ngừng hoạt động'}
              </p>
              <p>
                {cinema.address}, {cinema.city}
              </p>
              <p>{cinema.phone}</p>
            </div>
            <RoomList cinemaId={id} />
            <TicketPrices cinemaId={id} />
            <ProductStock cinemaId={id} />
          </div>
        )}
      </QueryContent>
      {editing && (
        <Dialog title="Sửa rạp" onClose={() => setEditing(false)}>
          <CinemaForm cinema={cinema} onSaved={() => setEditing(false)} />
        </Dialog>
      )}
    </AdminPage>
  )
}
