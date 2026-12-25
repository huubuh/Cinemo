import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { Button } from '../components/ui/button.jsx'
import { logout, profileQuery } from '../features/auth/authApi.js'
import ChangePasswordForm from '../features/auth/ChangePasswordForm.jsx'
import { isAdmin, useSession } from '../lib/session.js'

export default function AccountPage() {
  const [changingPassword, setChangingPassword] = useState(false)
  const admin = useSession(isAdmin)
  const query = useQuery(profileQuery)
  const { data: user, isPending, isLoadingError } = query
  const facts = [
    ['Email', user?.email],
    ['Số điện thoại', user?.phone],
  ].filter(([, value]) => value !== undefined && value !== null)

  return (
    <div className="page-container py-12 sm:py-16">
      <title>Tài khoản | Cinemo</title>
      {isPending && <div className="h-60 rounded bg-muted" role="status" aria-label="Đang tải tài khoản" />}
      {isLoadingError && <ErrorMessage query={query} />}
      {user && (
        <>
          <h1 className="mb-8 text-[3rem] wrap-anywhere sm:text-[4rem]">{user.fullName}</h1>
          <dl className="mb-8 flex flex-wrap gap-x-16 gap-y-6">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="font-semibold wrap-anywhere">{value}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <div className="flex flex-wrap gap-3">
        {admin && (
          <Button asChild variant="outline" className="sm:hidden">
            <Link to="/admin">Quản trị</Link>
          </Button>
        )}
        <Button
          type="button"
          variant="outline"
          aria-expanded={changingPassword}
          onClick={() => setChangingPassword(!changingPassword)}
        >
          Đổi mật khẩu
        </Button>
        <Button type="button" variant="ghost" onClick={logout}>
          Đăng xuất
        </Button>
      </div>
      {changingPassword && (
        <section className="mt-8 max-w-112 animate-rise">
          <ChangePasswordForm email={user?.email} />
        </section>
      )}
    </div>
  )
}
