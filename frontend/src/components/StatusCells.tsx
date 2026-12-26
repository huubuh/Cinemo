import { CirclePauseIcon, CirclePlayIcon } from 'lucide-react'
import ActionButton from './ActionButton.tsx'
import StatusBadge, { type Tone } from './StatusBadge.tsx'
import { TableActionsCell, TableCell } from './ui/table.tsx'

interface StatusCellsProps {
  status: [Tone, string]
  active: boolean
  actions?: [off: string, on: string]
  onToggle: () => Promise<unknown>
}

export default function StatusCells({
  status: [tone, label],
  active,
  actions: [off, on] = ['Tắt', 'Bật'],
  onToggle,
}: StatusCellsProps) {
  return (
    <>
      <TableCell>
        <StatusBadge tone={tone}>{label}</StatusBadge>
      </TableCell>
      <TableActionsCell>
        <ActionButton
          icon={active ? CirclePauseIcon : CirclePlayIcon}
          label={active ? off : on}
          action={onToggle}
        />
      </TableActionsCell>
    </>
  )
}
