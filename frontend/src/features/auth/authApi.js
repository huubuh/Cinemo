import { queryOptions } from '@tanstack/react-query'
import { apiGet, apiPost } from '../../lib/apiClient.js'
import { useSession } from '../../lib/session.js'

export const EMAIL_NOT_VERIFIED = 1107
const OTP_SEND_TOO_SOON = 1108

export const profileQuery = queryOptions({
  queryKey: ['me', 'profile'],
  queryFn: ({ signal }) => apiGet('/users/me', { auth: true, signal }),
})

async function signIn(path, body) {
  useSession.getState().setSession(await apiPost(path, body))
}

export const login = (values) => signIn('/auth/login', values)
export const loginWithGoogle = (idToken) => signIn('/auth/google', { idToken })
export const verifyEmail = (values) => signIn('/auth/verify-email', values)

export const register = (values) => apiPost('/auth/register', values)
export const resendVerification = (email) => apiPost('/auth/resend-verification', { email })

// Mã cũ vẫn dùng được
export async function ensureVerificationSent(email) {
  try {
    await resendVerification(email)
  } catch (error) {
    if (error.code !== OTP_SEND_TOO_SOON) throw error
  }
}

export const forgotPassword = (email) => apiPost('/auth/forgot-password', { email })

// Backend đã thu hồi mọi phiên
export async function resetPassword(values) {
  await apiPost('/auth/reset-password', values)
  useSession.getState().setSession(null)
}

export async function changePassword(values) {
  await apiPost('/auth/change-password', values, { auth: true })
  useSession.getState().setSession(null)
}

export function logout() {
  const { session, setSession } = useSession.getState()
  setSession(null)
  apiPost('/auth/logout', { refreshToken: session.refreshToken }).catch(() => {})
}
