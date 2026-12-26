import { useQuery } from '@tanstack/react-query'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { type ChangeEvent, useEffect, useRef } from 'react'
import FilterSelect from '../../components/FilterSelect.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import TextLink from '../../components/TextLink.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Input } from '../../components/ui/input.tsx'
import { adminCinemasQuery } from '../../features/cinema/cinemaAdminApi.ts'
import ShowtimeBoard from '../../features/showtime/ShowtimeBoard.tsx'
import { addDays, today } from '../../lib/date.ts'
import { useListParams } from '../../lib/useListParams.ts'
import AdminPage from './AdminPage.tsx'

export default function ShowtimesPage() {
  const { searchParams, updateParams } = useListParams()
  const query = useQuery(adminCinemasQuery)
  const requested = searchParams.get('cinema')
  const cinemas = query.data ?? []
  const cinema = cinemas.find(({ id }) => id === requested) ?? cinemas.at(0)
  const requestedDate = searchParams.get('date') ?? ''
  const date = Date.parse(requestedDate) ? requestedDate : today()
  const setDate = (next: string) => updateParams({ date: next })

  return (
    <AdminPage title="Suất chiếu" className="max-w-none">
      <QueryContent query={query}>
        {(cinemas) =>
          cinema ? (
            <>
              <div className="mb-8 grid gap-3 sm:grid-cols-[minmax(0,320px)_auto] sm:justify-between">
                <FilterSelect
                  label="Rạp"
                  options={cinemas.map(({ id, name }) => ({ value: id, label: name }))}
                  value={cinema.id}
                  onChange={(id) => updateParams({ cinema: id })}
                />
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Ngày trước"
                    onClick={() => setDate(addDays(date, -1))}
                  >
                    <ChevronLeftIcon />
                  </Button>
                  <DateInput value={date} onChange={setDate} />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Ngày sau"
                    onClick={() => setDate(addDays(date, 1))}
                  >
                    <ChevronRightIcon />
                  </Button>
                </div>
              </div>
              <ShowtimeBoard cinema={cinema} date={date} onToday={() => setDate('')} />
            </>
          ) : (
            <TextLink to="/admin/cinemas">Thêm rạp trước</TextLink>
          )
        }
      </QueryContent>
    </AdminPage>
  )
}

// Gõ dở vẫn là ngày hợp lệ nên phải đợi
function DateInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<number>(undefined)

  useEffect(() => {
    if (inputRef.current) inputRef.current.value = value
    return () => clearTimeout(timerRef.current)
  }, [value])

  function handleChange({ target }: ChangeEvent<HTMLInputElement>) {
    clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => target.value && onChange(target.value), 500)
  }

  return (
    <Input ref={inputRef} type="date" aria-label="Ngày chiếu" required defaultValue={value} onChange={handleChange} />
  )
}
