import { GiftIcon, LayoutDashboardIcon, LogOutIcon, type LucideIcon, TicketIcon, UserRoundIcon } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { isAdmin, useSession } from '../lib/session.ts'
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

const ADMIN_LINK: MenuLink = ['/admin', 'Quản trị', LayoutDashboardIcon]

export default function AccountMenu({ className, onLogout }: { className?: string; onLogout: () => void }) {
  const links = useSession(isAdmin) ? [...USER_LINKS, ADMIN_LINK] : USER_LINKS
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
