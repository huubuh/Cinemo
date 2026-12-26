import { UserRoundIcon } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useSession } from '../lib/session.ts'
import styles from './Header.module.css'

const LINK_CLASS = 'inline-flex min-h-11 items-center font-semibold hover:text-primary aria-[current=page]:text-primary'
const MENU_CLASS = `${LINK_CLASS} -mr-2 min-w-11 justify-center data-[state=open]:text-primary`

const LINKS = [
  ['/movies', 'Phim'],
  ['/cinemas', 'Rạp'],
  ['/promotions', 'Ưu đãi'],
]

const AccountMenu = lazy(() => import('./AccountMenu.tsx'))

export default function Header({ onLogout }: { onLogout: () => void }) {
  const session = useSession((state) => state.session)
  const { pathname, search, state } = useLocation()
  return (
    <header className={`sticky top-0 z-10 ${styles.header}`}>
      <div className="page-container flex h-(--header-height) items-center justify-between">
        <Link to="/" className="inline-flex min-h-11 items-center font-display text-[2rem] font-bold">
          Cinemo
        </Link>
        <nav className="flex gap-4 sm:gap-10" aria-label="Menu chính">
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} className={LINK_CLASS}>
              {label}
            </NavLink>
          ))}
          {session ? (
            <Suspense
              fallback={
                <span className={MENU_CLASS}>
                  <UserRoundIcon />
                </span>
              }
            >
              <AccountMenu className={MENU_CLASS} onLogout={onLogout} />
            </Suspense>
          ) : (
            <NavLink
              to="/login"
              state={state?.from ? state : { from: pathname + search }}
              className={`${MENU_CLASS} sm:mr-0`}
            >
              <UserRoundIcon className="sm:hidden" />
              <span className="max-sm:sr-only">Đăng nhập</span>
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}
