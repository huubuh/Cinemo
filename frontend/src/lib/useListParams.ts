import { type NavigateOptions, useSearchParams } from 'react-router-dom'

// page đếm từ 0
export function useListParams() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Math.max(0, (Number.parseInt(searchParams.get('page') ?? '', 10) || 1) - 1)

  function updateParams(changes: Record<string, string | number>, options?: NavigateOptions) {
    const next = new URLSearchParams(searchParams)
    next.delete('page')
    for (const [name, value] of Object.entries(changes)) {
      if (value) next.set(name, String(value))
      else next.delete(name)
    }
    setSearchParams(next, options)
  }

  const setPage = (next: number) => updateParams({ page: next + 1 })

  return { searchParams, page, setPage, updateParams }
}
