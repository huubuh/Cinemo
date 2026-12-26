import { EyeIcon, EyeOffIcon } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { toast } from 'sonner'
import ActionButton from '../../components/ActionButton.tsx'
import StatusBadge from '../../components/StatusBadge.tsx'
import { TableCell, TableRow, TableRowAction } from '../../components/ui/table.tsx'
import { formatDateRange } from '../../lib/date.ts'
import { formatDuration } from '../../lib/format.ts'
import { categoryNames } from './categoryNames.ts'
import { ADMIN_STATUS_LABELS, toggleMovie } from './movieAdminApi.ts'
import { NOW_SHOWING } from './movieApi.ts'
import MoviePoster from './MoviePoster.tsx'
import type { Movie } from './types.ts'

export default function AdminMovieRow({ movie }: { movie: Movie }) {
  const { search } = useLocation()
  const facts = [formatDuration(movie.durationMinutes), movie.ageRating].filter(Boolean)

  return (
    <TableRow>
      <TableCell className="wrap-anywhere">
        <div className="flex items-center gap-4">
          <MoviePoster title="" url={movie.posterUrl} className="w-14 shrink-0" />
          <div>
            <TableRowAction asChild>
              <Link to={{ pathname: `/admin/movies/${movie.id}`, search }} preventScrollReset>
                {movie.title}
              </Link>
            </TableRowAction>
            <p className="text-sm text-muted-foreground">{facts.join(', ')}</p>
          </div>
        </div>
      </TableCell>
      <TableCell>{categoryNames(movie)}</TableCell>
      <TableCell className="whitespace-nowrap tabular-nums">{formatDateRange(movie.releaseDate, movie.endDate)}</TableCell>
      <TableCell>
        {movie.active ? (
          <StatusBadge tone={movie.status === NOW_SHOWING ? 'success' : 'muted'}>
            {ADMIN_STATUS_LABELS[movie.status]}
          </StatusBadge>
        ) : (
          <StatusBadge tone="destructive">Đang ẩn</StatusBadge>
        )}
      </TableCell>
      <TableCell className="max-lg:absolute max-lg:right-2 max-lg:bottom-2 lg:text-right">
        <div className="relative inline-flex">
          <ActionButton
            icon={movie.active ? EyeOffIcon : EyeIcon}
            label={movie.active ? 'Ẩn' : 'Hiện'}
            action={() => changeVisibility(movie)}
          />
        </div>
      </TableCell>
    </TableRow>
  )
}

async function changeVisibility(movie: Movie) {
  const saved = await toggleMovie(movie)
  if (saved.active) return
  toast(`Đã ẩn ${saved.title}`, {
    description: 'Khách cũng không thấy các suất chiếu của phim này',
    duration: 8000,
    action: {
      label: 'Hoàn tác',
      onClick: () => toggleMovie(saved).catch((error) => toast.error(error.message)),
    },
  })
}
