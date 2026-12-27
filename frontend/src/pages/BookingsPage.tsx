import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import FilterTabs from '../components/FilterTabs.tsx'
import Pagination from '../components/Pagination.tsx'
import QueryContent from '../components/QueryContent.tsx'
import { Button } from '../components/ui/button.tsx'
import { bookingsQuery } from '../features/booking/bookingApi.ts'
import BookingCard from '../features/booking/BookingCard.tsx'
import { useListParams } from '../lib/useListParams.ts'

const PAST = 'past'
const TABS: [value: string, text: string][] = [['', 'Sắp chiếu'], [PAST, 'Đã qua']]

export default function BookingsPage() {
  const { searchParams, page, setPage, updateParams } = useListParams()
  const past = searchParams.get('tab') === PAST
  const query = useQuery(bookingsQuery(page, past))

  return (
    <div className="page-container py-12 sm:py-16">
      <title>Vé của tôi | Cinemo</title>
      <h1 className="mb-8 text-[3rem] sm:text-[4rem]">Vé của tôi</h1>
      <div className="mb-8 flex">
        <FilterTabs label="Nhóm vé" tabs={TABS} value={past ? PAST : ''} onChange={(tab) => updateParams({ tab })} />
      </div>
      <QueryContent query={query}>
        {(data) =>
          data.content.length > 0 ? (
            <>
              <ul className="grid gap-4 sm:gap-6 lg:grid-cols-2">
                {data.content.map((booking) => (
                  <li key={booking.id}>
                    <BookingCard booking={booking} />
                  </li>
                ))}
              </ul>
              <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
            </>
          ) : (
            <div className="flex flex-col items-start gap-6">
              <p>{past ? 'Chưa có vé nào đã qua' : 'Bạn không có vé nào sắp chiếu'}</p>
              {!past && (
                <Button asChild>
                  <Link to="/movies">Chọn phim</Link>
                </Button>
              )}
            </div>
          )
        }
      </QueryContent>
    </div>
  )
}
