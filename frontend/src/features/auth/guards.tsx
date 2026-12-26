import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { isAdmin, useSession } from '../../lib/session.ts'

export function RequireAuth() {
  const session = useSession((state) => state.session)
  const { pathname, search } = useLocation()
  return session ? <Outlet /> : <Navigate to="/login" replace state={{ from: pathname + search }} />
}

export function RequireAdmin() {
  return useSession(isAdmin) ? <Outlet /> : <Navigate to="/" replace />
}

export function GuestOnly() {
  const session = useSession((state) => state.session)
  const { state } = useLocation()
  return session ? <Navigate to={state?.from ?? '/'} replace /> : <Outlet />
}
