import { useQuery } from '@tanstack/react-query'
import FilterTabs from '../../components/FilterTabs.tsx'
import Pagination from '../../components/Pagination.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import SearchField from '../../components/SearchField.tsx'
import { Table, TableActionsHead, TableBody, TableHead, TableHeader } from '../../components/ui/table.tsx'
import AdminReviewRow from '../../features/review/AdminReviewRow.tsx'
import { adminReviewsQuery, REVIEW_STATUSES } from '../../features/review/reviewAdminApi.ts'
import { useListParams } from '../../lib/useListParams.ts'
import AdminPage from './AdminPage.tsx'

const TABS: [value: string, text: string][] = [['', 'Tất cả'], ...Object.entries(REVIEW_STATUSES)]

export default function ReviewsPage() {
  const { searchParams, page, setPage, updateParams } = useListParams()
  const requested = searchParams.get('status') ?? ''
  const status = requested in REVIEW_STATUSES ? requested : ''
  const q = searchParams.get('q') ?? ''
  const query = useQuery(adminReviewsQuery({ status, q, page }))

  return (
    <AdminPage title="Đánh giá">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <FilterTabs label="Trạng thái" tabs={TABS} value={status} onChange={(next) => updateParams({ status: next })} />
        <SearchField
          label="Tìm phim, tên, email"
          value={q}
          onChange={(next) => updateParams({ q: next }, { replace: true })}
        />
      </div>
      <QueryContent query={query} emptyText="Không có đánh giá nào">
        {(data) => (
          <>
            <Table>
              <TableHeader>
                <TableHead>Phim</TableHead>
                <TableHead>Khách</TableHead>
                <TableHead>Đánh giá</TableHead>
                <TableHead className="w-px">Trạng thái</TableHead>
                <TableActionsHead />
              </TableHeader>
              <TableBody>
                {data.content.map((review) => (
                  <AdminReviewRow key={review.id} review={review} />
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
