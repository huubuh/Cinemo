import { useQuery } from '@tanstack/react-query'
import { moviesQuery, NOW_SHOWING, soonestMoviesQuery, UPCOMING } from '../features/movie/movieApi.ts'
import MovieGrid from '../features/movie/MovieGrid.tsx'
import MovieHero, { MovieHeroSkeleton } from '../features/movie/MovieHero.tsx'
import MovieSection from '../features/movie/MovieSection.tsx'
import UpcomingList from '../features/movie/UpcomingList.tsx'
import { SCHEDULE_ID } from '../features/showtime/schedulePath.ts'

const HERO_SIZE = 5
const SECTION_SIZE = 8
// Điện thoại chỉ hiện 4 phim
const ITEM_CLASS = 'max-sm:nth-[n+5]:hidden'

export default function HomePage() {
  const nowShowing = useQuery(moviesQuery({ status: NOW_SHOWING, size: SECTION_SIZE }))
  const upcoming = useQuery(soonestMoviesQuery(SECTION_SIZE))
  const featured = nowShowing.data?.content.slice(0, HERO_SIZE) ?? []

  return (
    <>
      <title>Cinemo</title>
      {nowShowing.isPending && <MovieHeroSkeleton />}
      {featured.length > 0 ? <MovieHero movies={featured} scheduleId={SCHEDULE_ID} /> : <h1 className="sr-only">Cinemo</h1>}
      <div className="page-container">
        <MovieSection
          title="Phim đang chiếu"
          moreLink="/movies"
          emptyText="Chưa có phim đang chiếu"
          query={nowShowing}
          renderMovies={(movies) => <MovieGrid movies={movies} itemClassName={ITEM_CLASS} />}
        />
        <MovieSection
          title="Phim sắp chiếu"
          moreLink={`/movies?status=${UPCOMING}`}
          emptyText="Chưa có phim sắp chiếu"
          query={upcoming}
          renderMovies={(movies) => <UpcomingList movies={movies} itemClassName={ITEM_CLASS} />}
        />
      </div>
    </>
  )
}
