import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import type { Page } from '../lib/apiClient.ts'
import ErrorMessage from './ErrorMessage.tsx'

const isEmpty = (data: unknown) =>
  (Array.isArray(data) ? data : (data as Page<unknown>).content).length === 0

interface QueryContentProps<T> {
  query: UseQueryResult<T>
  emptyText?: string
  children?: (data: T) => ReactNode
}

export default function QueryContent<T>({ query, emptyText, children }: QueryContentProps<T>) {
  if (query.isPending) return <div className="h-80 rounded bg-muted" role="status" aria-label="Đang tải" />
  if (query.isLoadingError) return <ErrorMessage query={query} />
  if (emptyText && isEmpty(query.data)) return <p>{emptyText}</p>
  return children?.(query.data)
}
