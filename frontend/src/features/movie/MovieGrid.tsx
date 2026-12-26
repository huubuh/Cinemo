import MovieCard from './MovieCard.tsx'

const GRID = 'grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4'

export default function MovieGrid({ movies }) {
  return (
    <ul className={GRID}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <MovieCard movie={movie} />
        </li>
      ))}
    </ul>
  )
}

export function MovieGridSkeleton({ count = 4 }) {
  return (
    <div className={GRID} role="status" aria-label="Đang tải phim">
      {Array.from({ length: count }, (_, index) => (
        <div key={index}>
          <div className="aspect-2/3 rounded bg-muted" />
          <div className="mt-4 mb-10 h-6 w-2/3 rounded bg-muted" />
        </div>
      ))}
    </div>
  )
}
