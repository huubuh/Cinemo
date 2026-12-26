import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import FilterTabs from '../../components/FilterTabs.tsx'
import Pagination from '../../components/Pagination.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import SearchField from '../../components/SearchField.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { Table, TableBody, TableHead, TableHeader } from '../../components/ui/table.tsx'
import AdminBookingDetail from '../../features/booking/AdminBookingDetail.tsx'
import AdminBookingRow from '../../features/booking/AdminBookingRow.tsx'
import { adminBookingsQuery } from '../../features/booking/bookingAdminApi.ts'
import { BOOKING_STATUSES } from '../../features/booking/bookingApi.ts'
import type { AdminBooking } from '../../features/booking/types.ts'
import { useListParams } from '../../lib/useListParams.ts'
import AdminPage from './AdminPage.tsx'

const TABS: [value: string, text: string][] = [['', 'Tất cả'], ...Object.entries(BOOKING_STATUSES)]

export default function BookingsPage() {
  const [opened, setOpened] = useState<AdminBooking | null>(null)
  const { searchParams, page, setPage, updateParams } = useListParams()
  const requested = searchParams.get('status') ?? ''
  const status = requested in BOOKING_STATUSES ? requested : ''
  const q = searchParams.get('q') ?? ''
  const query = useQuery(adminBookingsQuery({ status, q, page }))

  return (
    <AdminPage title="Đơn đặt vé">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <FilterTabs label="Trạng thái" tabs={TABS} value={status} onChange={(next) => updateParams({ status: next })} />
        <SearchField
          label="Tìm mã đơn, tên, email"
          value={q}
          onChange={(next) => updateParams({ q: next }, { replace: true })}
        />
      </div>
      <QueryContent query={query} emptyText="Không có đơn nào">
        {(data) => (
          <>
            <Table>
              <TableHeader>
                <TableHead>Mã đơn</TableHead>
                <TableHead>Khách</TableHead>
                <TableHead>Suất chiếu</TableHead>
                <TableHead className="text-right">Tổng tiền</TableHead>
                <TableHead className="w-px">Trạng thái</TableHead>
              </TableHeader>
              <TableBody>
                {data.content.map((booking) => (
                  <AdminBookingRow key={booking.id} booking={booking} onOpen={() => setOpened(booking)} />
                ))}
              </TableBody>
            </Table>
            <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
          </>
        )}
      </QueryContent>
      {opened && (
        <Dialog title={`Đơn ${opened.code}`} onClose={() => setOpened(null)}>
          <AdminBookingDetail booking={opened} />
        </Dialog>
      )}
    </AdminPage>
  )
}
