import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import QueryContent from '../../components/QueryContent.jsx'
import { Button } from '../../components/ui/button.jsx'
import { Dialog } from '../../components/ui/dialog.jsx'
import { adminCinemasQuery } from '../../features/cinema/cinemaAdminApi.js'
import CinemaForm from '../../features/cinema/CinemaForm.jsx'
import AdminPage from './AdminPage.jsx'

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
          <ul>
            {cinemas.map((cinema) => (
              <li key={cinema.id}>
                <Link
                  to={`/admin/cinemas/${cinema.id}`}
                  className="group block border-t border-border py-4 wrap-anywhere lg:grid lg:grid-cols-[240px_160px_minmax(0,1fr)_140px] lg:gap-4"
                >
                  <p className="font-semibold group-hover:text-primary">{cinema.name}</p>
                  <p>{cinema.city}</p>
                  <p className="text-muted-foreground">{cinema.address}</p>
                  {!cinema.active && <p className="text-destructive lg:text-right">Ngừng hoạt động</p>}
                </Link>
              </li>
            ))}
          </ul>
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
