import { queryOptions } from '@tanstack/react-query'
import { apiDelete, apiGet, apiPatch, apiPost, apiPut } from './apiClient.js'
import { queryClient } from './queryClient.js'

const AUTH = { auth: true }

export const adminQuery = (path, params) =>
  queryOptions({
    queryKey: ['me', 'admin', path, params],
    queryFn: ({ signal }) => apiGet(path, { ...AUTH, params, signal }),
  })

// Giữ nguyên version trong lúc sửa
export const SNAPSHOT = { gcTime: 0, staleTime: 'static' }

const resourceOf = (path) => path.replace(/^\/admin/, '').split('/')[1]

async function saved(path, request, resource = resourceOf(path)) {
  const result = await request
  // Trang khách cũng dùng dữ liệu này
  queryClient.invalidateQueries({ refetchType: 'none' })
  await queryClient.refetchQueries({ type: 'active', predicate: ({ queryHash }) => queryHash.includes(resource) })
  return result
}

export const adminPost = (path, body) => saved(path, apiPost(path, body, AUTH))
export const adminPostAll = (path, bodies) =>
  saved(path, Promise.allSettled(bodies.map((body) => apiPost(path, body, AUTH))))
export const adminPut = (path, body, resource) => saved(path, apiPut(path, body, AUTH), resource)
export const adminSave = (path, id, body) => (id ? adminPut(`${path}/${id}`, body) : adminPost(path, body))
export const adminPatch = (path, body) => saved(path, apiPatch(path, body, AUTH))
export const adminDelete = (path, params) => saved(path, apiDelete(path, { ...AUTH, params }))
