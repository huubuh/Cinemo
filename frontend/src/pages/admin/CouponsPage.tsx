import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import QueryContent from '../../components/QueryContent.tsx'
import { Button } from '../../components/ui/button.tsx'
import { Dialog } from '../../components/ui/dialog.tsx'
import { Table, TableActionsHead, TableBody, TableHead, TableHeader } from '../../components/ui/table.tsx'
import CouponForm from '../../features/promotion/CouponForm.tsx'
import CouponRow from '../../features/promotion/CouponRow.tsx'
import { adminPromotionsQuery, couponsQuery } from '../../features/promotion/promotionAdminApi.ts'
import type { Coupon } from '../../features/promotion/types.ts'
import AdminPage from './AdminPage.tsx'

export default function CouponsPage() {
  const [editing, setEditing] = useState<Partial<Coupon> | null>(null)
  const query = useQuery(couponsQuery)
  const { data: promotions = [] } = useQuery(adminPromotionsQuery)

  return (
    <AdminPage
      title="Mã giảm giá"
      actions={
        <Button type="button" onClick={() => setEditing({})}>
          Thêm mã
        </Button>
      }
    >
      <QueryContent query={query} emptyText="Chưa có mã nào">
        {(coupons) => (
          <Table>
            <TableHeader>
              <TableHead>Mã</TableHead>
              <TableHead>Mức giảm</TableHead>
              <TableHead className="text-right">Đã dùng</TableHead>
              <TableHead>Thời gian</TableHead>
              <TableHead className="w-px">Trạng thái</TableHead>
              <TableActionsHead />
            </TableHeader>
            <TableBody>
              {coupons.map((coupon) => (
                <CouponRow
                  key={coupon.id}
                  coupon={coupon}
                  promotionTitle={promotions.find(({ id }) => id === coupon.promotionId)?.title}
                  onEdit={() => setEditing(coupon)}
                />
              ))}
            </TableBody>
          </Table>
        )}
      </QueryContent>
      {editing && (
        <Dialog title={editing.id ? 'Sửa mã' : 'Thêm mã'} onClose={() => setEditing(null)}>
          <CouponForm coupon={editing} promotions={promotions} onSaved={() => setEditing(null)} />
        </Dialog>
      )}
    </AdminPage>
  )
}
