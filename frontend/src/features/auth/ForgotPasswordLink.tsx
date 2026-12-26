import { Link } from 'react-router-dom'
import type { AuthState } from './types.ts'

export default function ForgotPasswordLink({ state }: { state: AuthState | null }) {
  return (
    <Link to="/forgot-password" state={state} className="text-sm text-muted-foreground hover:text-primary">
      Quên mật khẩu?
    </Link>
  )
}
