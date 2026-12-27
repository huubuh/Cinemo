import { useQuery } from '@tanstack/react-query'
import FilterTabs from '../../components/FilterTabs.tsx'
import Pagination from '../../components/Pagination.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import SearchField from '../../components/SearchField.tsx'
import { Table, TableActionsHead, TableBody, TableHead, TableHeader } from '../../components/ui/table.tsx'
import AdminRefundRow from '../../features/payment/AdminRefundRow.tsx'
import { adminRefundsQuery, REFUND_STATUSES } from '../../features/payment/refundAdminApi.ts'
import { useListParams } from '../../lib/useListParams.ts'
import AdminPage from './AdminPage.tsx'

const TABS: [value: string, text: string][] = [['', 'Tất cả'], ...Object.entries(REFUND_STATUSES)]

export default function RefundsPage() {
  const { searchParams, page, setPage, updateParams } = useListParams()
  const requested = searchParams.get('status') ?? ''
  const status = requested in REFUND_STATUSES ? requested : ''
  const q = searchParams.get('q') ?? ''
  const query = useQuery(adminRefundsQuery({ status, q, page }))

  return (
    <AdminPage title="Hoàn tiền">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <FilterTabs label="Trạng thái" tabs={TABS} value={status} onChange={(next) => updateParams({ status: next })} />
        <SearchField
          label="Tìm mã đơn, tên, email"
          value={q}
          onChange={(next) => updateParams({ q: next }, { replace: true })}
        />
      </div>
      <QueryContent query={query} emptyText="Không có khoản hoàn tiền nào">
        {(data) => (
          <>
            <Table>
              <TableHeader>
                <TableHead>Mã đơn</TableHead>
                <TableHead>Khách</TableHead>
                <TableHead>Thanh toán lúc</TableHead>
                <TableHead className="text-right">Số tiền</TableHead>
                <TableHead className="w-px">Trạng thái</TableHead>
                <TableActionsHead />
              </TableHeader>
              <TableBody>
                {data.content.map((refund) => (
                  <AdminRefundRow key={refund.id} refund={refund} />
                ))}
              </TableBody>
            </Table>
            <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
          </>
        )}
      </QueryContent>
    </AdminPage>
  )
}
