import { Link } from 'react-router-dom'

export default function ForgotPasswordLink({ state }) {
  return (
    <Link to="/forgot-password" state={state} className="text-sm text-muted-foreground hover:text-primary">
      Quên mật khẩu?
    </Link>
  )
}
