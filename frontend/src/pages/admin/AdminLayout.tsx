import { useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router-dom'

const SHOWTIMES = '/admin/showtimes'

const LINKS: [to: string, label: string][] = [
  ['/admin/movies', 'Phim'],
  ['/admin/categories', 'Thể loại'],
  ['/admin/cinemas', 'Rạp'],
  [SHOWTIMES, 'Suất chiếu'],
  ['/admin/products', 'Bắp nước'],
  ['/admin/accounts', 'Tài khoản'],
]

export default function AdminLayout() {
  const { pathname, search } = useLocation()
  // Nhớ rạp và ngày đang xem
  const [showtimesSearch, setShowtimesSearch] = useState('')
  if (pathname === SHOWTIMES && search !== showtimesSearch) setShowtimesSearch(search)

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[220px_minmax(0,1fr)]">
      <header className="flex flex-wrap items-center justify-between border-b border-border bg-card px-4 sm:px-10 lg:sticky lg:top-0 lg:h-dvh lg:flex-col lg:flex-nowrap lg:items-stretch lg:justify-start lg:gap-6 lg:border-r lg:border-b-0 lg:px-4 lg:py-6">
        <Link to="/admin" className="inline-flex min-h-11 items-center font-display text-[2rem] font-bold lg:px-3">
          Cinemo
        </Link>
        <nav
          className="order-last flex w-full flex-wrap gap-x-6 lg:order-none lg:flex-1 lg:flex-col lg:flex-nowrap lg:gap-1"
          aria-label="Menu quản trị"
        >
          {LINKS.map(([to, label]) => (
            <NavLink
              key={to}
              to={to === SHOWTIMES ? to + showtimesSearch : to}
              className="inline-flex min-h-11 items-center rounded font-semibold transition-colors hover:text-primary aria-[current=page]:text-primary lg:px-3 lg:aria-[current=page]:bg-muted"
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <Link to="/" className="inline-flex min-h-11 items-center text-muted-foreground hover:text-primary lg:px-3">
          Trang khách
        </Link>
      </header>
      <main>
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  )
}
