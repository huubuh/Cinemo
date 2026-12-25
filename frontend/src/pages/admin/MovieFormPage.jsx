import { useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import BackLink from '../../components/BackLink.jsx'
import QueryContent from '../../components/QueryContent.jsx'
import { adminMovieQuery } from '../../features/movie/movieAdminApi.js'
import MovieForm from '../../features/movie/MovieForm.jsx'
import AdminPage from './AdminPage.jsx'

export default function MovieFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const query = useQuery({ ...adminMovieQuery(id), enabled: Boolean(id) })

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
