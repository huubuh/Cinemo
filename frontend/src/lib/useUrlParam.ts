import { useSearchParams } from 'react-router-dom'

export function useUrlParam(name: string, options: string[]) {
  const [searchParams, setSearchParams] = useSearchParams()

  function setValue(value: string) {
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
  return [options.find((option) => option === requested), setValue] as const
}
