import { QueryClient } from '@tanstack/react-query'

const MAX_RETRIES = 1

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: (failureCount, error) => !(error.status && error.status >= 400 && error.status < 500) && failureCount < MAX_RETRIES,
    },
  },
})
