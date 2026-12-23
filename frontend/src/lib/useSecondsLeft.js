import { useEffect, useReducer } from 'react'

export function useSecondsLeft(until) {
  const [, tick] = useReducer((count) => count + 1, 0)
  useEffect(() => {
    if (!(until > Date.now())) return
    const timer = setInterval(() => {
      tick()
      if (Date.now() >= until) clearInterval(timer)
    }, 1000)
    return () => clearInterval(timer)
  }, [until])
  return Math.max(0, Math.ceil((until - Date.now()) / 1000)) || 0
}
