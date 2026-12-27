import { queryOptions } from '@tanstack/react-query'
import { ApiError, apiGet, apiPost, apiPut } from '../../lib/apiClient.ts'
import { queryClient } from '../../lib/queryClient.ts'
import { type Session, useSession } from '../../lib/session.ts'
import type { User } from './types.ts'

export const EMAIL_NOT_VERIFIED = 1107
const OTP_SEND_TOO_SOON = 1108

export const profileQuery = queryOptions({
  queryKey: ['me', 'profile'],
  queryFn: ({ signal }) => apiGet<User>('/users/me', { auth: true, signal }),
  staleTime: 0, // điểm đổi ở backend
})

export async function saveProfile(values: { fullName: string; phone: string }) {
  queryClient.setQueryData(profileQuery.queryKey, await apiPut<User>('/users/me', values, { auth: true }))
}

async function signIn(path: string, body: object) {
  useSession.getState().setSession(await apiPost<Session>(path, body))
}

export const login = (values: { email: string; password: string }) => signIn('/auth/login', values)
export const loginWithGoogle = (idToken?: string) => signIn('/auth/google', { idToken })
export const verifyEmail = (values: { email: string; otp: string }) => signIn('/auth/verify-email', values)

export const register = (values: { fullName: string; email: string; password: string }) =>
  apiPost('/auth/register', values)
export const resendVerification = (email: string) => apiPost('/auth/resend-verification', { email })

// Mã cũ vẫn dùng được
export async function ensureVerificationSent(email: string) {
  try {
    await resendVerification(email)
  } catch (error) {
    if (!(error instanceof ApiError) || error.code !== OTP_SEND_TOO_SOON) throw error
  }
}

export const forgotPassword = (email: string) => apiPost('/auth/forgot-password', { email })

// Backend đã thu hồi mọi phiên
export async function resetPassword(values: { email: string; otp: string; newPassword: string }) {
  await apiPost('/auth/reset-password', values)
  useSession.getState().setSession(null)
}

export async function changePassword(values: { currentPassword: string; newPassword: string }) {
  await apiPost('/auth/change-password', values, { auth: true })
  useSession.getState().setSession(null)
}

export function logout() {
  const { session, setSession } = useSession.getState()
  setSession(null)
  apiPost('/auth/logout', { refreshToken: session?.refreshToken }).catch(() => {})
}
