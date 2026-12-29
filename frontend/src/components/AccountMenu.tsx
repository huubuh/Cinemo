import { GiftIcon, LayoutDashboardIcon, LogOutIcon, type LucideIcon, StoreIcon, TicketIcon, UserRoundIcon } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { type Role, useSession, userRole } from '../lib/session.ts'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu.tsx'

type MenuLink = [to: string, label: string, icon: LucideIcon]

const USER_LINKS: MenuLink[] = [
  ['/account', 'Tài khoản', UserRoundIcon],
  ['/bookings', 'Vé của tôi', TicketIcon],
  ['/gifts', 'Đổi quà', GiftIcon],
]

const ROLE_LINKS: Partial<Record<Role, MenuLink>> = {
  ADMIN: ['/admin', 'Quản trị', LayoutDashboardIcon],
  STAFF: ['/staff', 'Quầy', StoreIcon],
}

export default function AccountMenu({ className, onLogout }: { className?: string; onLogout: () => void }) {
  const role = useSession(userRole)
  const roleLink = role && ROLE_LINKS[role]
  const links = roleLink ? [...USER_LINKS, roleLink] : USER_LINKS
  const { pathname } = useLocation()
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        className={className}
        aria-label="Menu tài khoản"
        aria-current={links.some(([to]) => pathname.startsWith(to)) ? 'page' : undefined}
      >
        <UserRoundIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {links.map(([to, label, Icon]) => (
          <DropdownMenuItem key={to} asChild>
            <NavLink to={to} className="font-semibold aria-[current=page]:text-primary">
              <Icon />
              {label}
            </NavLink>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="font-semibold" onSelect={onLogout}>
          <LogOutIcon />
          Đăng xuất
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
