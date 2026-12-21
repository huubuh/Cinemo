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

export async function apiGet(path, { params = {}, signal } = {}) {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== ''),
  )
  let response
  try {
    response = await fetch(`/api${path}${query.size ? `?${query}` : ''}`, { signal })
  } catch (error) {
    if (signal?.aborted) throw error
    throw new ApiError('Không kết nối được máy chủ, vui lòng thử lại')
  }
  const body = await response.json().catch(() => null)
  if (!response.ok || !body) {
    throw new ApiError(body?.message ?? 'Máy chủ đang gặp sự cố, vui lòng thử lại', {
      code: body?.code,
      status: response.status,
    })
  }
  return body.result
}
