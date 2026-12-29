import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { type Role, useSession, userRole } from '../../lib/session.ts'

export function RequireAuth() {
  const session = useSession((state) => state.session)
  const { pathname, search } = useLocation()
  return session ? <Outlet /> : <Navigate to="/login" replace state={{ from: pathname + search }} />
}

export function RequireRole({ role }: { role: Role }) {
  return useSession(userRole) === role ? <Outlet /> : <Navigate to="/" replace />
}

export function GuestOnly() {
  const session = useSession((state) => state.session)
  const { state } = useLocation()
  return session ? <Navigate to={state?.from ?? '/'} replace /> : <Outlet />
}
