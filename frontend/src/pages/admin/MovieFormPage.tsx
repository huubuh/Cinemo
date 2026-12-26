import { useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import BackLink from '../../components/BackLink.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import { adminMovieQuery } from '../../features/movie/movieAdminApi.ts'
import MovieForm from '../../features/movie/MovieForm.tsx'
import AdminPage from './AdminPage.tsx'

export default function MovieFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const query = useQuery({ ...adminMovieQuery(id!), enabled: Boolean(id) })

  const handleSaved = () => navigate('/admin/movies')

  return (
    <AdminPage title={id ? 'Sửa phim' : 'Thêm phim'} back={<BackLink to="/admin/movies">Phim</BackLink>}>
      {id ? (
        <QueryContent query={query}>{(movie) => <MovieForm movie={movie} onSaved={handleSaved} />}</QueryContent>
      ) : (
        <MovieForm onSaved={handleSaved} />
      )}
    </AdminPage>
  )
}
