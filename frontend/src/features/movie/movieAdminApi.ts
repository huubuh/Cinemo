import { queryOptions } from '@tanstack/react-query'
import { adminDelete, adminPatch, adminQuery, adminSave, SNAPSHOT } from '../../lib/adminApi.ts'
import { ApiError, apiPost, type Page, type Params } from '../../lib/apiClient.ts'
import { queryClient } from '../../lib/queryClient.ts'
import { ENDED, MAX_PAGE_SIZE, STATUS_LABELS } from './movieApi.ts'
import type { Category, Movie, MovieStatus, MovieValues } from './types.ts'

export const ADMIN_STATUS_LABELS: Record<MovieStatus, string> = { ...STATUS_LABELS, [ENDED]: 'Đã chiếu xong' }

export const adminMoviesQuery = (params: Params) => adminQuery<Page<Movie>>('/admin/movies', params)

export const adminMovieQuery = (id: string) =>
  queryOptions({ ...adminQuery<Movie>(`/admin/movies/${encodeURIComponent(id)}`), ...SNAPSHOT })

export const allMoviesQuery = queryOptions({
  ...SNAPSHOT,
  queryKey: ['me', 'admin', 'all-movies'],
  queryFn: async () => {
    const load = (page: number) => queryClient.fetchQuery(adminMoviesQuery({ page, size: MAX_PAGE_SIZE }))
    const first = await load(0)
    const rest = await Promise.all(Array.from({ length: first.totalPages - 1 }, (_, index) => load(index + 1)))
    return [first, ...rest].flatMap((page) => page.content)
  },
})

export const saveMovie = (id: string | undefined, values: MovieValues) =>
  adminSave<Movie>('/movies', id, values)

export const toggleMovie = ({ id, version, active }: Movie) =>
  adminPatch<Movie>(`/movies/${id}/visibility`, { active: !active, version })

export const saveCategory = (id: string | undefined, values: { name: string; description: string }) =>
  adminSave<Category>('/categories', id, values)

export const deleteCategory = (id: string) => adminDelete(`/categories/${id}`)

export async function uploadPoster(file: File) {
  const signed = await apiPost<Record<string, string>>('/admin/uploads/signature', { type: 'POSTER' }, { auth: true })
  const body = new FormData()
  body.set('file', file)
  body.set('api_key', signed.apiKey)
  body.set('timestamp', signed.timestamp)
  body.set('signature', signed.signature)
  body.set('folder', signed.folder)
  body.set('allowed_formats', signed.allowedFormats)
  const response = await fetch(signed.uploadUrl, { method: 'POST', body }).catch(() => null)
  if (!response?.ok) throw new ApiError('Không tải được ảnh, vui lòng thử lại hoặc chọn ảnh khác')
  return (await response.json()).secure_url
}
