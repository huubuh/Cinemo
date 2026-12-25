import { useQuery } from '@tanstack/react-query'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { useEffect, useRef } from 'react'
import FilterSelect from '../../components/FilterSelect.jsx'
import QueryContent from '../../components/QueryContent.jsx'
import TextLink from '../../components/TextLink.jsx'
import { Button } from '../../components/ui/button.jsx'
import { Input } from '../../components/ui/input.jsx'
import { adminCinemasQuery } from '../../features/cinema/cinemaAdminApi.js'
import ShowtimeBoard from '../../features/showtime/ShowtimeBoard.jsx'
import { addDays, today } from '../../lib/date.js'
import { useListParams } from '../../lib/useListParams.js'
import AdminPage from './AdminPage.jsx'

export default function ShowtimesPage() {
  const { searchParams, updateParams } = useListParams()
  const query = useQuery(adminCinemasQuery)
  const requested = searchParams.get('cinema')
  const cinema = query.data?.find(({ id }) => id === requested) ?? query.data?.[0]
  const requestedDate = searchParams.get('date')
  const date = Date.parse(requestedDate) ? requestedDate : today()
  const setDate = (next) => updateParams({ date: next })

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
function DateInput({ value, onChange }) {
  const inputRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    inputRef.current.value = value
    return () => clearTimeout(timerRef.current)
  }, [value])

  function handleChange({ target }) {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => target.value && onChange(target.value), 500)
  }

  return (
    <Input ref={inputRef} type="date" aria-label="Ngày chiếu" required defaultValue={value} onChange={handleChange} />
  )
}
