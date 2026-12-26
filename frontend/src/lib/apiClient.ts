import { useSession } from './session.ts'

export class ApiError extends Error {
  constructor(message, { code, status } = {}) {
    super(message)
    this.code = code
    this.status = status
  }
}

// 400: id sai định dạng
export function isNotFound(error) {
  return error?.status === 404 || error?.status === 400
}

const dropBlank = (key, value) => (value === '' ? undefined : value)

async function send(path, { method = 'GET', params = {}, body, token, signal }) {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== ''),
  )
  const headers = {}
  if (body) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`
  let response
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
function refreshSession(expiredToken) {
  return navigator.locks.request('cinemo-refresh', async () => {
    await useSession.persist.rehydrate()
    const { session, setSession } = useSession.getState()
    if (!session || session.accessToken !== expiredToken) return session
    try {
      const next = await send('/auth/refresh', { method: 'POST', body: { refreshToken: session.refreshToken } })
      setSession(next)
      return next
    } catch (error) {
      if (error.status !== 401 && error.status !== 403) throw error
      setSession(null)
      return null
    }
  })
}

async function sendWithAuth(path, options) {
  const token = useSession.getState().session?.accessToken
  try {
    return await send(path, { ...options, token })
  } catch (error) {
    if (error.status !== 401 || !token) throw error
    const session = await refreshSession(token)
    if (!session) throw new ApiError('Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại', { status: 401 })
    return send(path, { ...options, token: session.accessToken })
  }
}

const request = (path, { auth, ...options }) => (auth ? sendWithAuth : send)(path, options)

export const apiGet = (path, options = {}) => request(path, options)

export const apiPost = (path, body, options = {}) => request(path, { ...options, method: 'POST', body })

export const apiPut = (path, body, options = {}) => request(path, { ...options, method: 'PUT', body })

export const apiPatch = (path, body, options = {}) => request(path, { ...options, method: 'PATCH', body })

export const apiDelete = (path, options = {}) => request(path, { ...options, method: 'DELETE' })
