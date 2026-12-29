import { useQuery } from '@tanstack/react-query'
import { ArrowLeftIcon, type LucideIcon } from 'lucide-react'
import * as m from 'motion/react-m'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { profileQuery } from '../features/auth/authApi.ts'
import { Button } from '../components/ui/button.tsx'

export type SideLink = [to: string, name: string, icon: LucideIcon]

interface SideLayoutProps {
  home: string
  label: string
  links: SideLink[]
}

export default function SideLayout({ home, label, links }: SideLayoutProps) {
  const { pathname } = useLocation()
  const { data: user } = useQuery(profileQuery)
  const current = links.findIndex(([to]) => pathname.startsWith(to.split('?')[0]))

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[220px_minmax(0,1fr)] print:block">
      <header className="flex print:hidden flex-wrap items-center justify-between border-b border-border bg-card px-4 sm:px-10 lg:sticky lg:top-0 lg:h-dvh lg:flex-col lg:flex-nowrap lg:items-stretch lg:justify-start lg:gap-6 lg:border-r lg:border-b-0 lg:px-4 lg:py-6">
        <Link to={home} className="inline-flex min-h-11 items-center font-display text-[2rem] font-bold lg:px-3">
          Cinemo
        </Link>
        <nav
          className="relative isolate order-last flex w-full flex-wrap gap-x-6 lg:order-none lg:flex-1 lg:flex-col lg:flex-nowrap lg:gap-1"
          aria-label={label}
        >
          {current >= 0 && (
            <m.span
              className="absolute inset-x-0 top-0 -z-10 h-11 rounded bg-muted max-lg:hidden"
              initial={false}
              animate={{ y: `${current * 3}rem` }}
            />
          )}
          {links.map(([to, name, Icon]) => (
            <NavLink
              key={to}
              to={to}
              className="inline-flex min-h-11 items-center gap-3 rounded font-semibold transition-colors hover:text-primary aria-[current=page]:text-primary lg:px-3"
            >
              <Icon className="size-5 max-lg:hidden" />
              {name}
            </NavLink>
          ))}
        </nav>
        <div className="flex flex-col gap-4 max-lg:py-2 lg:border-t lg:border-border lg:pt-4">
          {user && (
            <div className="px-3 max-lg:hidden">
              <p className="truncate font-semibold" title={user.fullName}>
                {user.fullName}
              </p>
              <p className="truncate text-sm text-muted-foreground" title={user.email}>
                {user.email}
              </p>
            </div>
          )}
          <Button asChild variant="outline" size="sm">
            <Link to="/">
              <ArrowLeftIcon />
              Cinemo
            </Link>
          </Button>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  )
}
