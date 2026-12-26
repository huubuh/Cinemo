import ErrorMessage from './ErrorMessage.jsx'

export default function QueryContent({ query, emptyText, children }) {
  if (query.isPending) return <div className="h-80 rounded bg-muted" role="status" aria-label="Đang tải" />
  if (query.isLoadingError) return <ErrorMessage query={query} />
  if (emptyText && (query.data.content ?? query.data).length === 0) return <p>{emptyText}</p>
  return children(query.data)
}
