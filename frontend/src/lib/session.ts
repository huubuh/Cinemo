import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { queryClient } from './queryClient.ts'

const STORAGE_KEY = 'cinemo-session'

export type Role = 'CUSTOMER' | 'ADMIN' | 'STAFF'

export interface Session {
  accessToken: string
  refreshToken: string
}

interface SessionState {
  session: Session | null
  setSession: (session: Session | null) => void
}

export const useSession = create<SessionState>()(
  persist((set) => ({ session: null, setSession: (session) => set({ session }) }), { name: STORAGE_KEY }),
)

// Chỉ để ẩn hiện, backend mới chặn
export function userRole({ session }: SessionState): Role | undefined {
  if (!session) return undefined
  const payload = session.accessToken.split('.')[1].replaceAll('-', '+').replaceAll('_', '/')
  return JSON.parse(atob(payload)).role
}

// Đồng bộ giữa các tab
window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY) useSession.persist.rehydrate()
})

useSession.subscribe(({ session }) => {
  if (!session) queryClient.removeQueries({ queryKey: ['me'] })
})
