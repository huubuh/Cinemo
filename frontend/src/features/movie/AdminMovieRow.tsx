import { useMutation } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '../../components/ui/button.tsx'
import { formatDateRange } from '../../lib/date.ts'
import { formatDuration } from '../../lib/format.ts'
import { categoryNames } from './categoryNames.ts'
import { ADMIN_STATUS_LABELS, toggleMovie } from './movieAdminApi.ts'
import MoviePoster from './MoviePoster.tsx'
import type { Movie } from './types.ts'

export default function AdminMovieRow({ movie }: { movie: Movie }) {
  const { mutate, isPending } = useMutation({
    mutationFn: toggleMovie,
    onSuccess: (saved) => {
      if (saved.active) return
      toast(`Đã ẩn ${saved.title}`, {
        description: 'Khách cũng không thấy các suất chiếu của phim này',
        duration: 8000,
        action: { label: 'Hoàn tác', onClick: () => mutate(saved) },
      })
    },
    onError: (error) => toast.error(error.message),
  })
  const facts = [formatDuration(movie.durationMinutes), movie.ageRating, categoryNames(movie)].filter(Boolean)
  return (
    <li className="grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-x-4 border-t border-border py-3 xl:grid-cols-[56px_minmax(0,1fr)_220px_120px_80px]">
      <div className={movie.active ? undefined : 'opacity-50'}>
        <MoviePoster title="" url={movie.posterUrl} />
      </div>
      <div className="xl:contents">
        <div>
          <Link
            to={`/admin/movies/${movie.id}`}
            className="inline-flex min-h-11 items-center font-semibold wrap-anywhere hover:text-primary"
          >
            {movie.title}
          </Link>
          <p className="text-sm text-muted-foreground max-sm:hidden">{facts.join(', ')}</p>
        </div>
        <p className="text-sm tabular-nums">{formatDateRange(movie.releaseDate, movie.endDate)}</p>
        <p className="text-sm text-muted-foreground">{movie.active ? ADMIN_STATUS_LABELS[movie.status] : 'Đang ẩn'}</p>
      </div>
      <Button type="button" variant="ghost" size="sm" disabled={isPending} onClick={() => mutate(movie)}>
        {movie.active ? 'Ẩn' : 'Hiện'}
      </Button>
    </li>
  )
}
