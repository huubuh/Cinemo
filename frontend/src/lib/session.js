import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { queryClient } from './queryClient.js'

const STORAGE_KEY = 'cinemo-session'

export const useSession = create(
  persist((set) => ({ session: null, setSession: (session) => set({ session }) }), { name: STORAGE_KEY }),
)

// Đồng bộ giữa các tab
window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY) useSession.persist.rehydrate()
})

useSession.subscribe(({ session }) => {
  if (!session) queryClient.removeQueries({ queryKey: ['me'] })
})
