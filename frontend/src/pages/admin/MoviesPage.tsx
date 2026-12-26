import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import Pagination from '../../components/Pagination.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import { Button } from '../../components/ui/button.tsx'
import AdminMovieRow from '../../features/movie/AdminMovieRow.tsx'
import { ADMIN_STATUS_LABELS, adminMoviesQuery } from '../../features/movie/movieAdminApi.ts'
import MovieFilters from '../../features/movie/MovieFilters.tsx'
import { useListParams } from '../../lib/useListParams.ts'
import AdminPage from './AdminPage.tsx'

const TABS: [value: string, text: string][] = [['', 'Tất cả'], ...Object.entries(ADMIN_STATUS_LABELS)]

export default function MoviesPage() {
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
          <Link to="/admin/movies/new">Thêm phim</Link>
        </Button>
      }
    >
      <div className="flex flex-wrap gap-x-6" role="group" aria-label="Trạng thái chiếu">
        {TABS.map(([value, label]) => (
          <button
            key={value}
            type="button"
            className="min-h-11 text-muted-foreground transition-colors hover:text-foreground aria-pressed:font-semibold aria-pressed:text-primary"
            aria-pressed={value === status}
            onClick={() => updateParams({ status: value })}
          >
            {label}
          </button>
        ))}
      </div>
      <MovieFilters q={q} categoryId={categoryId} onChange={updateParams} />
      <QueryContent query={query}>
        {(data) =>
          data.content.length === 0 ? (
            <p>Không có phim nào</p>
          ) : (
            <>
              <ul>
                {data.content.map((movie) => (
                  <AdminMovieRow key={movie.id} movie={movie} />
                ))}
              </ul>
              <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
            </>
          )
        }
      </QueryContent>
    </AdminPage>
  )
}
