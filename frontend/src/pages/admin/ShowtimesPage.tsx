import { useQuery } from '@tanstack/react-query'
import FilterSelect from '../../components/FilterSelect.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import TextLink from '../../components/TextLink.tsx'
import { adminCinemasQuery } from '../../features/cinema/cinemaAdminApi.ts'
import ShowtimeBoard from '../../features/showtime/ShowtimeBoard.tsx'
import { today } from '../../lib/date.ts'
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

  return (
    <AdminPage
      title="Suất chiếu"
      className="max-w-none"
      actions={
        cinema && (
          <FilterSelect
            label="Rạp"
            className="h-11 w-auto min-w-56 font-semibold"
            options={cinemas.map(({ id, name }) => ({ value: id, label: name }))}
            value={cinema.id}
            onChange={(id) => updateParams({ cinema: id })}
          />
        )
      }
    >
      <QueryContent query={query}>
        {() =>
          cinema ? (
            <ShowtimeBoard cinema={cinema} date={date} onDateChange={(next) => updateParams({ date: next })} />
          ) : (
            <TextLink to="/admin/cinemas">Thêm rạp trước</TextLink>
          )
        }
      </QueryContent>
    </AdminPage>
  )
}
