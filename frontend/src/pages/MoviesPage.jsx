import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Pagination from '../components/Pagination.jsx'
import { Button } from '../components/ui/button.jsx'
import { moviesQuery, NOW_SHOWING, UPCOMING } from '../features/movie/movieApi.js'
import MovieFilters from '../features/movie/MovieFilters.jsx'
import MovieGrid, { MovieGridSkeleton } from '../features/movie/MovieGrid.jsx'
import StatusTabs from '../features/movie/StatusTabs.jsx'

const PAGE_SIZE = 12

export default function MoviesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const status = searchParams.get('status') === UPCOMING ? UPCOMING : NOW_SHOWING
  const q = searchParams.get('q') ?? ''
  const categoryId = searchParams.get('category') ?? ''
  const page = Math.max(0, (Number.parseInt(searchParams.get('page'), 10) || 1) - 1)

  const query = useQuery(moviesQuery({ status, q, categoryId, page, size: PAGE_SIZE }))
  const { data, isPending, isLoadingError } = query

  function updateParams(changes) {
    const next = new URLSearchParams(searchParams)
    next.delete('page')
    for (const [name, value] of Object.entries(changes)) {
      if (value) next.set(name, value)
      else next.delete(name)
    }
    setSearchParams(next)
  }

  return (
    <div className="page-container pt-8 pb-16">
      <title>Phim | Cinemo</title>
      <h1 className="sr-only">Phim</h1>
      <StatusTabs status={status} onChange={(next) => updateParams({ status: next })} />
      <MovieFilters q={q} categoryId={categoryId} onChange={updateParams} />
      {isPending && <MovieGridSkeleton count={PAGE_SIZE} />}
      {isLoadingError && <ErrorMessage query={query} />}
      {data?.content.length > 0 && (
        <>
          <MovieGrid movies={data.content} />
          <Pagination
            page={page}
            totalPages={data.totalPages}
            onChange={(nextPage) => updateParams({ page: String(nextPage + 1) })}
          />
        </>
      )}
      {data?.content.length === 0 && (
        <div className="flex flex-col items-start gap-4">
          <p>Không có phim nào khớp với lựa chọn của bạn.</p>
          <Button type="button" variant="outline" onClick={() => setSearchParams({ status })}>
            Xóa bộ lọc
          </Button>
        </div>
      )}
    </div>
  )
}
