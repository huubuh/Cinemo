import { queryOptions } from '@tanstack/react-query'
import { adminDelete, adminPatch, adminQuery, adminSave, SNAPSHOT } from '../../lib/adminApi.js'
import { ApiError, apiPost } from '../../lib/apiClient.js'
import { queryClient } from '../../lib/queryClient.js'
import { ENDED, MAX_PAGE_SIZE, STATUS_LABELS } from './movieApi.js'

export const ADMIN_STATUS_LABELS = { ...STATUS_LABELS, [ENDED]: 'Đã chiếu xong' }

export const adminMoviesQuery = (params) => adminQuery('/admin/movies', params)

export const adminMovieQuery = (id) =>
  queryOptions({ ...adminQuery(`/admin/movies/${encodeURIComponent(id)}`), ...SNAPSHOT })

export const allMoviesQuery = queryOptions({
  ...SNAPSHOT,
  queryKey: ['me', 'admin', 'all-movies'],
  queryFn: async () => {
    const load = (page) => queryClient.fetchQuery(adminMoviesQuery({ page, size: MAX_PAGE_SIZE }))
    const first = await load(0)
    const rest = await Promise.all(Array.from({ length: first.totalPages - 1 }, (_, index) => load(index + 1)))
    return [first, ...rest].flatMap((page) => page.content)
  },
})

export const saveMovie = (id, values) => adminSave('/movies', id, values)

export const toggleMovie = ({ id, version, active }) =>
  adminPatch(`/movies/${id}/visibility`, { active: !active, version })

export const saveCategory = (id, values) => adminSave('/categories', id, values)

export const deleteCategory = (id) => adminDelete(`/categories/${id}`)

export async function uploadPoster(file) {
  const signed = await apiPost('/admin/uploads/signature', { type: 'POSTER' }, { auth: true })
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
