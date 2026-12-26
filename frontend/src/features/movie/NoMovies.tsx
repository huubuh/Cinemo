import { useQuery } from '@tanstack/react-query'
import { Button } from '../../components/ui/button.tsx'
import { moviesQuery, NOW_SHOWING, STATUS_LABELS, UPCOMING } from './movieApi.ts'

type PublicStatus = keyof typeof STATUS_LABELS

const statusText = (status: PublicStatus) => STATUS_LABELS[status].toLowerCase()

interface NoMoviesProps {
  params: { status: PublicStatus
  q: string
  categoryId: string }
  onChangeStatus: (status: PublicStatus) => void
  onClear: () => void
}

export default function NoMovies({ params, onChangeStatus, onClear }: NoMoviesProps) {
  const { status, q, categoryId } = params
  const otherStatus = status === UPCOMING ? NOW_SHOWING : UPCOMING
  const { data: others } = useQuery({
    ...moviesQuery({ ...params, status: otherStatus, page: 0 }),
    enabled: Boolean(q || categoryId),
  })

  return (
    <div className="flex flex-col items-start gap-4">
      <p>Không tìm thấy phim nào {statusText(status)}</p>
      <div className="flex flex-wrap gap-3">
        {others && others.totalElements > 0 && (
          <Button type="button" onClick={() => onChangeStatus(otherStatus)}>
            Xem {others.totalElements} phim {statusText(otherStatus)}
          </Button>
        )}
        <Button type="button" variant="outline" onClick={onClear}>
          Xóa bộ lọc
        </Button>
      </div>
    </div>
  )
}
