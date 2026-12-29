import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import Pagination from '../../components/Pagination.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import StatusBadge from '../../components/StatusBadge.tsx'
import { formatTime } from '../../lib/date.ts'
import { useListParams } from '../../lib/useListParams.ts'
import { BOOKING_STATUSES, bookedSeats } from '../booking/bookingApi.ts'
import type { Booking } from '../booking/types.ts'
import { shiftSalesQuery } from './counterApi.ts'

export default function ShiftSales({ shiftId }: { shiftId: string }) {
  const { page, setPage } = useListParams()
  const query = useQuery(shiftSalesQuery(shiftId, page))
  return (
    <section>
      <h2 className="mb-4 font-sans text-lg font-semibold">Đơn đã bán</h2>
      <QueryContent query={query} emptyText="Chưa bán đơn nào">
        {(data) => (
          <>
            <ul className="divide-y divide-border rounded bg-card">
              {data.content.map((sale) => (
                <li key={sale.id}>
                  <SaleLink sale={sale} />
                </li>
              ))}
            </ul>
            <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
          </>
        )}
      </QueryContent>
    </section>
  )
}

// Không ghi số tiền, kẻo cộng ra tiền phải có
function SaleLink({ sale }: { sale: Booking }) {
  const items = [
    sale.seats.length > 0 && `Ghế ${bookedSeats(sale)}`,
    ...sale.products.map(({ name, quantity }) => `${quantity} × ${name}`),
  ]
  return (
    <Link to={`/staff/shift/${sale.code}`} className="flex items-center gap-4 p-4 transition-colors hover:bg-accent sm:px-6">
      <p className="self-start font-semibold tabular-nums">{formatTime(sale.confirmedAt ?? sale.createdAt)}</p>
      <div className="min-w-0 flex-1">
        <p className="wrap-anywhere">{items.filter(Boolean).join(', ')}</p>
        <p className="text-sm tabular-nums text-muted-foreground">{sale.code}</p>
      </div>
      {sale.status !== 'CONFIRMED' && <StatusBadge tone="muted">{BOOKING_STATUSES[sale.status]}</StatusBadge>}
    </Link>
  )
}
