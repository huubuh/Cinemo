import { useQuery } from '@tanstack/react-query'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Pagination from '../components/Pagination.jsx'
import { moviesQuery, NOW_SHOWING, UPCOMING } from '../features/movie/movieApi.js'
import MovieFilters from '../features/movie/MovieFilters.jsx'
import MovieGrid, { MovieGridSkeleton } from '../features/movie/MovieGrid.jsx'
import NoMovies from '../features/movie/NoMovies.jsx'
import StatusTabs from '../features/movie/StatusTabs.jsx'
import { useListParams } from '../lib/useListParams.js'

const PAGE_SIZE = 12

export default function MoviesPage() {
  const { searchParams, page, setPage, updateParams } = useListParams()
  const status = searchParams.get('status') === UPCOMING ? UPCOMING : NOW_SHOWING
  const q = searchParams.get('q') ?? ''
  const categoryId = searchParams.get('category') ?? ''

  const params = { status, q, categoryId, page, size: PAGE_SIZE }
  const query = useQuery(moviesQuery(params))
  const { data, isPending, isLoadingError } = query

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
          <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
      {data?.content.length === 0 && (
        <NoMovies
          params={params}
          onChangeStatus={(next) => updateParams({ status: next })}
          onClear={() => updateParams({ q: '', category: '' })}
        />
      )}
    </div>
  )
}
