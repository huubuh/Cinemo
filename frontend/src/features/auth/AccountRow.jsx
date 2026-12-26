import { ArrowLeftRightIcon, LockIcon, LockOpenIcon } from 'lucide-react'
import ActionButton from '../../components/ActionButton.jsx'
import ConfirmButton from '../../components/ConfirmButton.jsx'
import IconButton from '../../components/IconButton.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { TableActionsCell, TableCell, TableRow } from '../../components/ui/table.jsx'
import { ROLES, toggleLock } from './accountAdminApi.js'

export default function AccountRow({ account, cinemaName, onChangeCinema }) {
  const locked = account.status === 'LOCKED'

  return (
    <TableRow>
      <TableCell className="wrap-anywhere">
        <p className="font-semibold">{account.fullName}</p>
        <p className="text-sm text-muted-foreground">{account.email}</p>
      </TableCell>
      <TableCell className="whitespace-nowrap">{ROLES[account.role]}</TableCell>
      <TableCell>{cinemaName}</TableCell>
      <TableCell>
        <StatusBadge tone={locked ? 'destructive' : 'success'}>{locked ? 'Đã khóa' : 'Hoạt động'}</StatusBadge>
      </TableCell>
      <TableActionsCell>
        {account.role !== 'ADMIN' && (
          <>
            {account.role === 'STAFF' && (
              <IconButton icon={ArrowLeftRightIcon} label="Đổi rạp" onClick={onChangeCinema} />
            )}
            {locked ? (
              <ActionButton icon={LockOpenIcon} label="Mở khóa" action={() => toggleLock(account)} />
            ) : (
              <ConfirmButton
                icon={LockIcon}
                title={`Khóa tài khoản ${account.fullName}?`}
                description="Phiên đang đăng nhập còn dùng được tối đa 15 phút."
                label="Khóa"
                action={() => toggleLock(account)}
              />
            )}
          </>
        )}
      </TableActionsCell>
    </TableRow>
  )
}
