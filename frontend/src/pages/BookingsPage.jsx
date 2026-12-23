import { useQuery } from '@tanstack/react-query'
import { Link, useSearchParams } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Pagination from '../components/Pagination.jsx'
import { Button } from '../components/ui/button.jsx'
import { bookingsQuery } from '../features/booking/bookingApi.js'
import BookingCard from '../features/booking/BookingCard.jsx'

export default function BookingsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Math.max(0, (Number.parseInt(searchParams.get('page'), 10) || 1) - 1)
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
      {data?.content.length > 0 && (
        <>
          <ul>
            {data.content.map((booking) => (
              <li key={booking.id}>
                <BookingCard booking={booking} />
              </li>
            ))}
          </ul>
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onChange={(next) => setSearchParams(next > 0 ? { page: next + 1 } : {})}
          />
        </>
      )}
    </div>
  )
}
