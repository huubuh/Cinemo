import { keepPreviousData, useQuery } from '@tanstack/react-query'
import ErrorMessage from '../components/ErrorMessage.tsx'
import Pagination from '../components/Pagination.tsx'
import { moviesQuery, NOW_SHOWING, UPCOMING } from '../features/movie/movieApi.ts'
import MovieFilters from '../features/movie/MovieFilters.tsx'
import MovieGrid, { MovieGridSkeleton } from '../features/movie/MovieGrid.tsx'
import NoMovies from '../features/movie/NoMovies.tsx'
import StatusTabs from '../features/movie/StatusTabs.tsx'
import { useListParams } from '../lib/useListParams.ts'

const PAGE_SIZE = 12

export default function MoviesPage() {
  const { searchParams, page, setPage, updateParams } = useListParams()
  const status: typeof NOW_SHOWING | typeof UPCOMING = searchParams.get('status') === UPCOMING ? UPCOMING : NOW_SHOWING
  const q = searchParams.get('q') ?? ''
  const categoryId = searchParams.get('category') ?? ''

  const params = { status, q, categoryId, page, size: PAGE_SIZE }
  const query = useQuery({ ...moviesQuery(params), placeholderData: keepPreviousData })
  const { data, isPending, isLoadingError } = query

  return (
    <div className="page-container pt-8 pb-16">
      <title>Phim | Cinemo</title>
      <h1 className="sr-only">Phim</h1>
      <StatusTabs status={status} onChange={(next) => updateParams({ status: next })} />
      <div className="mt-6 mb-10 sm:mt-8 sm:mb-12">
        <MovieFilters q={q} categoryId={categoryId} onChange={updateParams} />
      </div>
      {isPending && <MovieGridSkeleton count={PAGE_SIZE} />}
      {isLoadingError && <ErrorMessage query={query} />}
      {data && data.content.length > 0 && (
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
