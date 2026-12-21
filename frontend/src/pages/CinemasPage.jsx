import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { cinemasQuery } from '../features/cinema/cinemaApi.js'

export default function CinemasPage() {
  const query = useQuery(cinemasQuery)
  const { data: cinemas, isPending, isLoadingError } = query
  const byCity = [...Map.groupBy(cinemas ?? [], (cinema) => cinema.city)]

  return (
    <div className="page-container pt-8 pb-16">
      <title>Rạp | Cinemo</title>
      <h1 className="mb-8 text-[3rem] sm:mb-12 sm:text-[4rem] lg:text-[6rem]">Rạp Cinemo</h1>
      {isPending && <div className="h-80 rounded bg-muted" role="status" aria-label="Đang tải danh sách rạp" />}
      {isLoadingError && <ErrorMessage query={query} />}
      {cinemas?.length === 0 && <p>Hiện chưa có rạp nào mở cửa.</p>}
      {byCity.map(([city, items]) => (
        <section key={city} className="grid gap-x-10 border-t border-border py-8 lg:grid-cols-[320px_minmax(0,1fr)]">
          <h2 className="mb-4 text-[2rem] sm:text-[2.5rem]">{city}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {items.map((cinema) => (
              <li key={cinema.id}>
                <Link
                  to={`/cinemas/${cinema.id}`}
                  className="group block h-full rounded bg-card p-6 transition-colors hover:bg-accent"
                >
                  <p className="mb-2 text-lg/snug font-semibold group-hover:text-primary">{cinema.name}</p>
                  <p className="text-sm/normal text-muted-foreground">{cinema.address}</p>
                  {cinema.phone && <p className="text-sm/normal text-muted-foreground">{cinema.phone}</p>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
