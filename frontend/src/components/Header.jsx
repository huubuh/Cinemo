import { UserRoundIcon } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { isAdmin, useSession } from '../lib/session.js'
import styles from './Header.module.css'

const LINK_CLASS = 'inline-flex min-h-11 items-center font-semibold hover:text-primary aria-[current=page]:text-primary'

const LINKS = [
  ['/movies', 'Phim'],
  ['/cinemas', 'Rạp'],
]

export default function Header() {
  const session = useSession((state) => state.session)
  const admin = useSession(isAdmin)
  const { pathname, search, state } = useLocation()
  return (
    <header className={`sticky top-0 z-10 ${styles.header}`}>
      <div className="page-container flex h-(--header-height) items-center justify-between">
        <Link to="/" className="inline-flex min-h-11 items-center font-display text-[2rem] font-bold">
          Cinemo
        </Link>
        <nav className="flex gap-5 sm:gap-10" aria-label="Menu chính">
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} className={LINK_CLASS}>
              {label}
            </NavLink>
          ))}
          {session ? (
            <>
              {admin && (
                <Link to="/admin" className={`${LINK_CLASS} max-sm:hidden`}>
                  Quản trị
                </Link>
              )}
              <NavLink to="/bookings" className={LINK_CLASS}>
                Vé<span className="max-sm:sr-only">&nbsp;của tôi</span>
              </NavLink>
              <NavLink to="/account" className={`${LINK_CLASS} -mr-2 min-w-11 justify-center`} aria-label="Tài khoản">
                <UserRoundIcon />
              </NavLink>
            </>
          ) : (
            <NavLink to="/login" state={state?.from ? state : { from: pathname + search }} className={LINK_CLASS}>
              Đăng nhập
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}
