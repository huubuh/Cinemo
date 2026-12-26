import { type Session, useSession } from './session.ts'

export type Params = Record<string, string | number | null | undefined>

interface RequestOptions {
  auth?: boolean
  params?: Params
  signal?: AbortSignal
}

interface SendOptions extends Omit<RequestOptions, 'auth'> {
  method?: string
  body?: object
  token?: string
}

export interface Page<T> {
  content: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export class ApiError extends Error {
  code?: number
  status?: number

  constructor(message: string, { code, status }: { code?: number; status?: number } = {}) {
    super(message)
    this.code = code
    this.status = status
  }
}

// 400: id sai định dạng
export function isNotFound(error: ApiError | null) {
  return error?.status === 404 || error?.status === 400
}

const dropBlank = (_key: string, value: unknown) => (value === '' ? undefined : value)

async function send<T>(
  path: string,
  { method = 'GET', params = {}, body, token, signal }: SendOptions,
): Promise<T> {
  const query = new URLSearchParams(
    Object.entries(params)
      .filter(([, value]) => value !== undefined && value !== null && value !== '')
      .map(([name, value]) => [name, String(value)]),
  )
  const headers: Record<string, string> = {}
  if (body) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`
  let response: Response
  try {
    response = await fetch(`/api${path}${query.size ? `?${query}` : ''}`, {
      method,
      headers,
      body: body && JSON.stringify(body, dropBlank),
      signal,
    })
  } catch (error) {
    if (signal?.aborted) throw error
    throw new ApiError('Không kết nối được máy chủ, vui lòng thử lại')
  }
  const data = await response.json().catch(() => null)
  if (!response.ok || !data) {
    throw new ApiError(data?.message ?? 'Máy chủ đang gặp sự cố, vui lòng thử lại', {
      code: data?.code,
      status: response.status,
    })
  }
  return data.result
}

// Refresh token chỉ dùng một lần
function refreshSession(expiredToken: string): Promise<Session | null> {
  return navigator.locks.request('cinemo-refresh', async () => {
    await useSession.persist.rehydrate()
    const { session, setSession } = useSession.getState()
    if (!session || session.accessToken !== expiredToken) return session
    try {
      const next = await send<Session>('/auth/refresh', { method: 'POST', body: { refreshToken: session.refreshToken } })
      setSession(next)
      return next
    } catch (error) {
      if (!(error instanceof ApiError) || (error.status !== 401 && error.status !== 403)) throw error
      setSession(null)
      return null
    }
  })
}

async function sendWithAuth<T>(path: string, options: SendOptions): Promise<T> {
  const token = useSession.getState().session?.accessToken
  try {
    return await send<T>(path, { ...options, token })
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401 || !token) throw error
    const session = await refreshSession(token)
    if (!session) throw new ApiError('Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại', { status: 401 })
    return send<T>(path, { ...options, token: session.accessToken })
  }
}

const request = <T>(path: string, { auth, ...options }: RequestOptions & SendOptions) =>
  auth ? sendWithAuth<T>(path, options) : send<T>(path, options)

export const apiGet = <T>(path: string, options: RequestOptions = {}) => request<T>(path, options)

export const apiPost = <T>(path: string, body?: object, options: RequestOptions = {}) =>
  request<T>(path, { ...options, method: 'POST', body })

export const apiPut = <T>(path: string, body?: object, options: RequestOptions = {}) =>
  request<T>(path, { ...options, method: 'PUT', body })

export const apiPatch = <T>(path: string, body?: object, options: RequestOptions = {}) =>
  request<T>(path, { ...options, method: 'PATCH', body })

export const apiDelete = <T>(path: string, options: RequestOptions = {}) =>
  request<T>(path, { ...options, method: 'DELETE' })
