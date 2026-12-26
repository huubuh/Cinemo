import { ApiError, apiPost } from './apiClient.ts'

export type ImageType = 'POSTER' | 'PRODUCT' | 'PROMOTION' | 'GIFT'

interface UploadSignature {
  uploadUrl: string
  apiKey: string
  timestamp: number
  signature: string
  folder: string
  allowedFormats: string
}

export async function uploadImage(type: ImageType, file: File): Promise<string> {
  const signed = await apiPost<UploadSignature>('/admin/uploads/signature', { type }, { auth: true })
  const body = new FormData()
  body.set('file', file)
  body.set('api_key', signed.apiKey)
  body.set('timestamp', String(signed.timestamp))
  body.set('signature', signed.signature)
  body.set('folder', signed.folder)
  body.set('allowed_formats', signed.allowedFormats)
  const response = await fetch(signed.uploadUrl, { method: 'POST', body }).catch(() => null)
  if (!response?.ok) throw new ApiError('Không tải được ảnh, vui lòng thử lại hoặc chọn ảnh khác')
  return (await response.json()).secure_url
}
