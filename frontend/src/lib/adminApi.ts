import { queryOptions } from '@tanstack/react-query'
import { apiDelete, apiGet, apiPatch, apiPost, apiPut, type Params } from './apiClient.ts'
import { queryClient } from './queryClient.ts'

const AUTH = { auth: true }

export const adminQuery = <T>(path: string, params?: Params) =>
  queryOptions({
    queryKey: ['me', 'admin', path, params],
    queryFn: ({ signal }) => apiGet<T>(path, { ...AUTH, params, signal }),
  })

// Giữ nguyên version trong lúc sửa
export const SNAPSHOT = { gcTime: 0, staleTime: 'static' } as const

const resourceOf = (path: string) => path.replace(/^\/admin/, '').split('/')[1]

async function saved<T>(path: string, request: Promise<T>, resource = resourceOf(path)) {
  const result = await request
  // Trang khách cũng dùng dữ liệu này
  queryClient.invalidateQueries({ refetchType: 'none' })
  await queryClient.refetchQueries({ type: 'active', predicate: ({ queryHash }) => queryHash.includes(resource) })
  return result
}

export const adminPost = <T>(path: string, body: object) => saved(path, apiPost<T>(path, body, AUTH))
export const adminPostAll = <T>(path: string, bodies: object[]) =>
  saved(path, Promise.allSettled(bodies.map((body) => apiPost<T>(path, body, AUTH))))
export const adminPut = <T>(path: string, body: object, resource?: string) =>
  saved(path, apiPut<T>(path, body, AUTH), resource)
export const adminSave = <T>(path: string, id: string | undefined, body: object) =>
  id ? adminPut<T>(`${path}/${id}`, body) : adminPost<T>(path, body)
export const adminPatch = <T>(path: string, body: object) => saved(path, apiPatch<T>(path, body, AUTH))
export const adminDelete = (path: string, params?: Params) => saved(path, apiDelete(path, { ...AUTH, params }))
