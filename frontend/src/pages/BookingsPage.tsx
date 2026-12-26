import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage.tsx'
import Pagination from '../components/Pagination.tsx'
import { Button } from '../components/ui/button.tsx'
import { bookingsQuery } from '../features/booking/bookingApi.ts'
import BookingCard from '../features/booking/BookingCard.tsx'
import { useListParams } from '../lib/useListParams.ts'

export default function BookingsPage() {
  const { page, setPage } = useListParams()
  const query = useQuery(bookingsQuery(page))
  const { data, isPending, isLoadingError } = query

  return (
    <div className="page-container py-12 sm:py-16">
      <title>Vé của tôi | Cinemo</title>
      <h1 className="mb-8 text-[3rem] sm:text-[4rem]">Vé của tôi</h1>
      {isPending && <div className="h-80 rounded bg-muted" role="status" aria-label="Đang tải vé" />}
      {isLoadingError && <ErrorMessage query={query} />}
      {data?.content.length === 0 && (
        <div className="flex flex-col items-start gap-6">
          <p>Bạn chưa đặt vé nào</p>
          <Button asChild>
            <Link to="/movies">Chọn phim</Link>
          </Button>
        </div>
      )}
      {data && data.content.length > 0 && (
        <>
          <ul>
            {data.content.map((booking) => (
              <li key={booking.id}>
                <BookingCard booking={booking} />
              </li>
            ))}
          </ul>
          <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  )
}
