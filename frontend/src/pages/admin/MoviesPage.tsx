import { useQuery } from '@tanstack/react-query'
import { Link, Outlet, useLocation } from 'react-router-dom'
import FilterTabs from '../../components/FilterTabs.tsx'
import Pagination from '../../components/Pagination.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Table, TableActionsHead, TableBody, TableHead, TableHeader } from '../../components/ui/table.tsx'
import AdminMovieRow from '../../features/movie/AdminMovieRow.tsx'
import { ADMIN_STATUS_LABELS, adminMoviesQuery } from '../../features/movie/movieAdminApi.ts'
import MovieFilters from '../../features/movie/MovieFilters.tsx'
import { useListParams } from '../../lib/useListParams.ts'
import AdminPage from './AdminPage.tsx'

const TABS: [value: string, text: string][] = [['', 'Tất cả'], ...Object.entries(ADMIN_STATUS_LABELS)]

export default function MoviesPage() {
  const { search } = useLocation()
  const { searchParams, page, setPage, updateParams } = useListParams()
  const requested = searchParams.get('status') ?? ''
  const status = requested in ADMIN_STATUS_LABELS ? requested : ''
  const q = searchParams.get('q') ?? ''
  const categoryId = searchParams.get('category') ?? ''
  const query = useQuery(adminMoviesQuery({ status, q, categoryId, page }))

  return (
    <AdminPage
      title="Phim"
      actions={
        <Button asChild>
          <Link to={{ pathname: '/admin/movies/new', search }} preventScrollReset>Thêm phim</Link>
        </Button>
      }
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <FilterTabs
          label="Trạng thái chiếu"
          tabs={TABS}
          value={status}
          onChange={(next) => updateParams({ status: next })}
        />
        <MovieFilters q={q} categoryId={categoryId} onChange={updateParams} />
      </div>
      <QueryContent query={query} emptyText="Không có phim nào">
        {(data) => (
          <>
            <Table>
              <TableHeader>
                <TableHead>Phim</TableHead>
                <TableHead>Thể loại</TableHead>
                <TableHead>Lịch chiếu</TableHead>
                <TableHead className="w-px">Trạng thái</TableHead>
                <TableActionsHead />
              </TableHeader>
              <TableBody>
                {data.content.map((movie) => (
                  <AdminMovieRow key={movie.id} movie={movie} />
                ))}
              </TableBody>
            </Table>
            <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
          </>
        )}
      </QueryContent>
      <Outlet />
    </AdminPage>
  )
}
