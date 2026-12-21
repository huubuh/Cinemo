import { useQuery } from '@tanstack/react-query'
import { moviesQuery, NOW_SHOWING, soonestMoviesQuery, UPCOMING } from '../features/movie/movieApi.js'
import MovieGrid from '../features/movie/MovieGrid.jsx'
import MovieHero, { MovieHeroSkeleton } from '../features/movie/MovieHero.jsx'
import MovieSection from '../features/movie/MovieSection.jsx'
import UpcomingList from '../features/movie/UpcomingList.jsx'

const HERO_SIZE = 5
const SECTION_SIZE = 8

export default function HomePage() {
  const nowShowing = useQuery(moviesQuery({ status: NOW_SHOWING, size: SECTION_SIZE }))
  const upcoming = useQuery(soonestMoviesQuery(SECTION_SIZE))
  const featured = nowShowing.data?.content.slice(0, HERO_SIZE) ?? []

  return (
    <>
      <title>Cinemo</title>
      {nowShowing.isPending && <MovieHeroSkeleton />}
      {featured.length > 0 ? <MovieHero movies={featured} /> : <h1 className="sr-only">Cinemo</h1>}
      <div className="page-container">
        <MovieSection
          title="Phim đang chiếu"
          moreLink="/movies"
          emptyText="Hiện chưa có phim đang chiếu."
          query={nowShowing}
          renderMovies={(movies) => <MovieGrid movies={movies} />}
        />
        <MovieSection
          title="Phim sắp chiếu"
          moreLink={`/movies?status=${UPCOMING}`}
          emptyText="Chưa có lịch phim sắp chiếu."
          query={upcoming}
          renderMovies={(movies) => <UpcomingList movies={movies} />}
        />
      </div>
    </>
  )
}
