import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import FilterTabs from '../../components/FilterTabs.tsx'
import Pagination from '../../components/Pagination.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import SearchField from '../../components/SearchField.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { Table, TableActionsHead, TableBody, TableHead, TableHeader } from '../../components/ui/table.tsx'
import { accountsQuery, ROLES } from '../../features/auth/accountAdminApi.ts'
import AccountRow from '../../features/auth/AccountRow.tsx'
import StaffCinemaForm from '../../features/auth/StaffCinemaForm.tsx'
import StaffForm from '../../features/auth/StaffForm.tsx'
import type { Account } from '../../features/auth/types.ts'
import { adminCinemasQuery } from '../../features/cinema/cinemaAdminApi.ts'
import { useListParams } from '../../lib/useListParams.ts'
import AdminPage from './AdminPage.tsx'

const TABS: [value: string, text: string][] = [['', 'Tất cả'], ...Object.entries(ROLES)]

export default function AccountsPage() {
  const [creating, setCreating] = useState(false)
  const [moving, setMoving] = useState<Account | null>(null)
  const { searchParams, page, setPage, updateParams } = useListParams()
  const requested = searchParams.get('role') ?? ''
  const role = requested in ROLES ? requested : ''
  const q = searchParams.get('q') ?? ''
  const query = useQuery(accountsQuery({ role, q, page }))
  const { data: cinemas } = useQuery(adminCinemasQuery)

  return (
    <AdminPage
      title="Tài khoản"
      actions={
        <Button type="button" onClick={() => setCreating(true)}>
          Thêm nhân viên
        </Button>
      }
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <FilterTabs label="Vai trò" tabs={TABS} value={role} onChange={(next) => updateParams({ role: next })} />
        <SearchField
          label="Tìm theo tên hoặc email"
          value={q}
          onChange={(next) => updateParams({ q: next }, { replace: true })}
        />
      </div>
      <QueryContent query={query} emptyText="Không có tài khoản nào">
        {(data) => (
          <>
            <Table>
              <TableHeader>
                <TableHead>Tài khoản</TableHead>
                <TableHead>Vai trò</TableHead>
                <TableHead>Rạp</TableHead>
                <TableHead className="w-px">Trạng thái</TableHead>
                <TableActionsHead />
              </TableHeader>
              <TableBody>
                {data.content.map((account) => (
                  <AccountRow
                    key={account.id}
                    account={account}
                    cinemaName={cinemas?.find(({ id }) => id === account.cinemaId)?.name}
                    onChangeCinema={() => setMoving(account)}
                  />
                ))}
              </TableBody>
            </Table>
            <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
          </>
        )}
      </QueryContent>
      {creating && (
        <Dialog title="Thêm nhân viên" onClose={() => setCreating(false)}>
          <StaffForm onSaved={() => setCreating(false)} />
        </Dialog>
      )}
      {moving && (
        <Dialog title={`Đổi rạp của ${moving.fullName}`} onClose={() => setMoving(null)}>
          <StaffCinemaForm account={moving} onSaved={() => setMoving(null)} />
        </Dialog>
      )}
    </AdminPage>
  )
}
