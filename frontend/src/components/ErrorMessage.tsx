import type { UseQueryResult } from '@tanstack/react-query'
import { Button } from './ui/button.tsx'

export default function ErrorMessage({ query }: { query: Pick<UseQueryResult, 'error' | 'isFetching' | 'refetch'> }) {
  return (
    <div className="flex flex-col items-start gap-4 rounded bg-card p-6" role="alert">
      <p>{query.error?.message}</p>
      <Button type="button" variant="outline" disabled={query.isFetching} onClick={() => query.refetch()}>
        {query.isFetching ? 'Đang thử lại…' : 'Thử lại'}
      </Button>
    </div>
  )
}
