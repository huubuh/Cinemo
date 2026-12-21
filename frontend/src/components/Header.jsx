import { Link, NavLink } from 'react-router-dom'
import styles from './Header.module.css'

const LINKS = [
  ['/movies', 'Phim'],
  ['/cinemas', 'Rạp'],
]

export default function Header() {
  return (
    <header className={`sticky top-0 z-10 ${styles.header}`}>
      <div className="page-container flex h-(--header-height) items-center justify-between">
        <Link to="/" className="inline-flex min-h-11 items-center font-display text-[2rem] font-bold">
          Cinemo
        </Link>
        <nav className="flex gap-6 sm:gap-10" aria-label="Menu chính">
          {LINKS.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className="inline-flex min-h-11 items-center font-semibold hover:text-primary aria-[current=page]:text-primary"
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
