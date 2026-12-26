import { useQuery } from '@tanstack/react-query'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import QueryContent from '../../components/QueryContent.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { adminMovieQuery } from '../../features/movie/movieAdminApi.ts'
import MovieForm from '../../features/movie/MovieForm.tsx'

export default function MovieDialog() {
  const { id = '' } = useParams()
  const { search } = useLocation()
  const navigate = useNavigate()
  const query = useQuery({ ...adminMovieQuery(id), enabled: Boolean(id) })

  const close = () => navigate({ pathname: '/admin/movies', search }, { replace: true, preventScrollReset: true })

  return (
    <Dialog title={id ? 'Sửa phim' : 'Thêm phim'} className="max-w-5xl" onClose={close}>
      {id ? (
        <QueryContent query={query}>{(movie) => <MovieForm movie={movie} onSaved={close} />}</QueryContent>
      ) : (
        <MovieForm onSaved={close} />
      )}
    </Dialog>
  )
}
