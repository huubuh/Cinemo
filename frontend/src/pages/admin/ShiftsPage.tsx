import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import FilterSelect from '../../components/FilterSelect.tsx'
import Pagination from '../../components/Pagination.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { Table, TableBody, TableHead, TableHeader } from '../../components/ui/table.tsx'
import { adminCinemasQuery } from '../../features/cinema/cinemaAdminApi.ts'
import AdminShiftRow from '../../features/counter/AdminShiftRow.tsx'
import { adminShiftsQuery } from '../../features/counter/shiftAdminApi.ts'
import ShiftFacts from '../../features/counter/ShiftFacts.tsx'
import ShiftRefunds from '../../features/counter/ShiftRefunds.tsx'
import type { Shift } from '../../features/counter/types.ts'
import { useListParams } from '../../lib/useListParams.ts'
import AdminPage from './AdminPage.tsx'

export default function ShiftsPage() {
  const [opened, setOpened] = useState<Shift | null>(null)
  const { searchParams, page, setPage, updateParams } = useListParams()
  const { data: cinemas = [] } = useQuery(adminCinemasQuery)
  const cinemaId = searchParams.get('cinema') ?? ''
  const query = useQuery(adminShiftsQuery({ cinemaId, page }))

  return (
    <AdminPage
      title="Ca làm"
      actions={
        <FilterSelect
          label="Rạp"
          allLabel="Tất cả rạp"
          className="h-11 w-auto min-w-56 font-semibold"
          options={cinemas.map(({ id, name }) => ({ value: id, label: name }))}
          value={cinemaId}
          onChange={(next) => updateParams({ cinema: next })}
        />
      }
    >
      <QueryContent query={query} emptyText="Chưa có ca nào">
        {(data) => (
          <>
            <Table>
              <TableHeader>
                <TableHead>Nhân viên</TableHead>
                <TableHead>Thời gian</TableHead>
                <TableHead className="text-right">Phải có</TableHead>
                <TableHead className="text-right">Đếm được</TableHead>
                <TableHead className="w-px">Chênh lệch</TableHead>
                <TableHead>Ghi chú</TableHead>
              </TableHeader>
              <TableBody>
                {data.content.map((shift) => (
                  <AdminShiftRow key={shift.id} shift={shift} onOpen={() => setOpened(shift)} />
                ))}
              </TableBody>
            </Table>
            <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
          </>
        )}
      </QueryContent>
      {opened && (
        <Dialog title={`${opened.staffName}, ${opened.cinemaName}`} onClose={() => setOpened(null)}>
          <ShiftFacts shift={opened} />
          {opened.refundedCash + opened.refundedTransfer > 0 && <ShiftRefunds shiftId={opened.id} />}
        </Dialog>
      )}
    </AdminPage>
  )
}
