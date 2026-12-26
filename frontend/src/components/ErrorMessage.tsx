import { Button } from './ui/button.tsx'

export default function ErrorMessage({ query }) {
  return (
    <div className="flex flex-col items-start gap-4 rounded bg-card p-6" role="alert">
      <p>{query.error.message}</p>
      <Button type="button" variant="outline" disabled={query.isFetching} onClick={() => query.refetch()}>
        {query.isFetching ? 'Đang thử lại…' : 'Thử lại'}
      </Button>
    </div>
  )
}
