import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import BackLink from '../components/BackLink.tsx'
import ErrorMessage from '../components/ErrorMessage.tsx'
import { cinemaQuery } from '../features/cinema/cinemaApi.ts'
import CinemaSchedule from '../features/showtime/CinemaSchedule.tsx'
import { isNotFound } from '../lib/apiClient.ts'

export default function CinemaDetailPage() {
  const { id = '' } = useParams()
  const query = useQuery(cinemaQuery(id))
  const { data: cinema, isPending, isLoadingError, error } = query
  const notFound = isNotFound(error)

  return (
    <div className="page-container pt-4 pb-16">
      <title>{cinema ? `${cinema.name} | Cinemo` : 'Cinemo'}</title>
      <BackLink to="/cinemas">Tất cả rạp</BackLink>
      {isPending && <div className="h-80 rounded bg-muted" role="status" aria-label="Đang tải rạp" />}
      {cinema && (
        <>
          <h1 className="mb-4 text-[3rem] sm:text-[4rem]">{cinema.name}</h1>
          <p className="mb-12 text-muted-foreground sm:mb-16">
            {cinema.address}, {cinema.city}
            {cinema.phone && <span className="block">{cinema.phone}</span>}
          </p>
          <CinemaSchedule cinemaId={cinema.id} />
        </>
      )}
      {notFound && <h1>Không tìm thấy rạp này</h1>}
      {isLoadingError && !notFound && <ErrorMessage query={query} />}
    </div>
  )
}
