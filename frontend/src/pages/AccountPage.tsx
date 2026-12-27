import { useQuery } from '@tanstack/react-query'
import { LogOutIcon } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import { Link } from 'react-router-dom'
import QueryContent from '../components/QueryContent.tsx'
import { Button } from '../components/ui/button.tsx'
import { Dialog } from '../components/ui/dialog.tsx'
import { logout, profileQuery } from '../features/auth/authApi.ts'
import ChangePasswordForm from '../features/auth/ChangePasswordForm.tsx'
import ProfileForm from '../features/auth/ProfileForm.tsx'
import SetPasswordButton from '../features/auth/SetPasswordButton.tsx'
import PointsCard from '../features/gift/PointsCard.tsx'

export default function AccountPage() {
  const [editing, setEditing] = useState<'profile' | 'password' | null>(null)
  const query = useQuery(profileQuery)
  const close = () => setEditing(null)

  return (
    <div className="page-container py-12 sm:py-16">
      <title>Tài khoản | Cinemo</title>
      <h1 className="mb-8 text-[3rem] sm:text-[4rem]">Tài khoản</h1>
      <QueryContent query={query}>
        {(user) => (
          <>
            <div className="grid items-start gap-4 sm:gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <PointsCard points={user.loyaltyPoints}>
                <Button asChild>
                  <Link to="/gifts">Đổi quà</Link>
                </Button>
              </PointsCard>
              <section className="rounded bg-card px-4 sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4 sm:py-6">
                  <h2 className="font-sans text-2xl font-semibold wrap-anywhere">{user.fullName}</h2>
                  <Button type="button" variant="outline" onClick={() => setEditing('profile')}>
                    Sửa hồ sơ
                  </Button>
                </div>
                <dl>
                  <ProfileRow label="Email">{user.email}</ProfileRow>
                  <ProfileRow label="Số điện thoại">{user.phone ?? 'Chưa có'}</ProfileRow>
                  <ProfileRow
                    label="Mật khẩu"
                    action={
                      user.hasPassword ? (
                        <Button type="button" variant="outline" onClick={() => setEditing('password')}>
                          Đổi mật khẩu
                        </Button>
                      ) : (
                        <SetPasswordButton email={user.email} />
                      )
                    }
                  >
                    {user.hasPassword ? '••••••••' : 'Chưa có'}
                  </ProfileRow>
                </dl>
                <div className="border-t border-border py-3">
                  <Button type="button" variant="ghost" className="-ml-4 px-4" onClick={logout}>
                    <LogOutIcon />
                    Đăng xuất
                  </Button>
                </div>
              </section>
            </div>
            {editing === 'profile' && (
              <Dialog title="Sửa hồ sơ" onClose={close}>
                <ProfileForm user={user} onSaved={close} />
              </Dialog>
            )}
            {editing === 'password' && (
              <Dialog title="Đổi mật khẩu" onClose={close}>
                <ChangePasswordForm email={user.email} />
              </Dialog>
            )}
          </>
        )}
      </QueryContent>
    </div>
  )
}

interface ProfileRowProps {
  label: string
  action?: ReactNode
  children: ReactNode
}

function ProfileRow({ label, action, children }: ProfileRowProps) {
  return (
    <div className="grid min-h-18 grid-cols-[minmax(0,1fr)_auto] content-center items-center gap-x-4 border-t border-border py-3 sm:grid-cols-[176px_minmax(0,1fr)_auto]">
      <dt className="text-sm text-muted-foreground sm:text-base">{label}</dt>
      <dd className="wrap-anywhere max-sm:row-start-2">{children}</dd>
      {action && <dd className="max-sm:row-span-2">{action}</dd>}
    </div>
  )
}
