import { ApiError, apiPost } from './apiClient.ts'

export async function uploadImage(type, file) {
  const signed = await apiPost('/admin/uploads/signature', { type }, { auth: true })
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
