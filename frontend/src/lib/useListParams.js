import { useSearchParams } from 'react-router-dom'

// page đếm từ 0
export function useListParams() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Math.max(0, (Number.parseInt(searchParams.get('page'), 10) || 1) - 1)

  function updateParams(changes, options) {
    const next = new URLSearchParams(searchParams)
    next.delete('page')
    for (const [name, value] of Object.entries(changes)) {
      if (value) next.set(name, value)
      else next.delete(name)
    }
    setSearchParams(next, options)
  }

  const setPage = (next) => updateParams({ page: next + 1 })

  return { searchParams, page, setPage, updateParams }
}
