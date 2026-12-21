import { useSearchParams } from 'react-router-dom'

export function useUrlParam(name, options) {
  const [searchParams, setSearchParams] = useSearchParams()

  function setValue(value) {
    setSearchParams(
      (params) => {
        if (value) params.set(name, value)
        else params.delete(name)
        return params
      },
      { replace: true, preventScrollReset: true },
    )
  }

  const requested = searchParams.get(name)
  return [options.find((option) => option === requested), setValue]
}
