import { useMutation } from '@tanstack/react-query'
import { cn } from 'cn'
import { WrenchIcon } from 'lucide-react'
import { useState } from 'react'
import FormField from '../../components/FormField.tsx'
import RoomFrame from '../../components/RoomFrame.tsx'
import UnsavedGuard from '../../components/UnsavedGuard.tsx'
import { Button } from '../../components/ui/button.tsx'
import { moveFocus } from '../../lib/gridArrows.ts'
import { saveLayout } from './cinemaAdminApi.ts'
import { SEAT_OPTIONS, SEAT_TYPES, seatClass, seatSpan } from './roomTypes.ts'
import {
  AISLE,
  cellsInRoom,
  MAINTENANCE,
  MAX_COLUMNS,
  MAX_ROWS,
  NEW_LAYOUT,
  paint,
  paintRow,
  toSeats,
} from './seatLayout.ts'
import type { RoomCell, Tool } from './seatLayout.ts'
import type { RoomLayout } from './types.ts'

const TOOLS: { value: Tool; label: string }[] = [...SEAT_OPTIONS, { value: MAINTENANCE, label: 'Bảo trì' }, { value: AISLE, label: 'Lối đi' }]

export default function SeatLayoutEditor({ layout, onSaved }: { layout: RoomLayout; onSaved: () => void }) {
  const initial = layout.totalRows === 0 ? NEW_LAYOUT : layout
  const [totalRows, setTotalRows] = useState(initial.totalRows)
  const [totalColumns, setTotalColumns] = useState(initial.totalColumns)
  const [savedSeats] = useState(() => toSeats(initial.seats))
  const [seats, setSeats] = useState(savedSeats)
  const [tool, setTool] = useState<Tool>('STANDARD')
  const cells = cellsInRoom(seats, totalRows, totalColumns)
  const placed = cells.flatMap(({ rowIndex, columnIndex, seat }) =>
    seat ? [{ rowIndex, columnIndex, type: seat.type, status: seat.status }] : [],
  )
  const { mutate, isPending, error } = useMutation({
    mutationFn: () =>
      saveLayout(layout.roomId, {
        totalRows,
        totalColumns,
        version: layout.version,
        seats: placed,
      }),
    onSuccess: onSaved,
  })
  const dirty =
    seats !== savedSeats || totalRows !== initial.totalRows || totalColumns !== initial.totalColumns

  return (
    <div className="flex flex-col gap-8">
      <UnsavedGuard when={dirty && !isPending} />
      <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
        <div className="flex gap-3">
          <SizeInput label="Số hàng" max={MAX_ROWS} value={totalRows} onChange={setTotalRows} />
          <SizeInput label="Số cột" max={MAX_COLUMNS} value={totalColumns} onChange={setTotalColumns} />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Loại ô cần tô" style={{ '--seat': '18px' }}>
          {TOOLS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              className="inline-flex min-h-12 items-center gap-2 rounded border border-input px-3 transition-colors hover:border-foreground aria-pressed:border-primary aria-pressed:bg-muted"
              aria-pressed={value === tool}
              onClick={() => setTool(value)}
            >
              <Swatch tool={value} />
              {label}
            </button>
          ))}
        </div>
      </div>
      <SeatGrid
        totalRows={totalRows}
        totalColumns={totalColumns}
        cells={cells}
        onPaint={(row, column) => setSeats((current) => paint(current, row, column, tool, totalColumns))}
        onPaintRow={(row) => setSeats((current) => paintRow(current, row, tool, totalColumns))}
      />
      <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-3">
        {error && (
          <p className="text-destructive" role="alert">
            {error.message}
          </p>
        )}
        <p className="tabular-nums" aria-live="polite">
          {placed.length > 0 ? `${placed.length} ghế` : 'Phòng phải có ít nhất một ghế'}
        </p>
        <Button type="button" size="lg" disabled={isPending || placed.length === 0} onClick={() => mutate()}>
          {isPending ? 'Đang lưu…' : 'Lưu sơ đồ'}
        </Button>
      </div>
    </div>
  )
}

interface SizeInputProps {
  label: string
  max: number
  value: number
  onChange: (value: number) => void
}

function SizeInput({ label, max, value, onChange }: SizeInputProps) {
  return (
    <FormField
      label={label}
      type="number"
      className="w-24"
      min={1}
      max={max}
      defaultValue={value}
      onChange={({ target }) => target.value && target.validity.valid && onChange(target.valueAsNumber)}
      onBlur={(event) => {
        event.target.value = String(value)
      }}
    />
  )
}

const EMPTY_CELL = 'size-(--seat) rounded border border-dashed border-input'

function Swatch({ tool }: { tool: Tool }) {
  if (tool === AISLE) return <span className={EMPTY_CELL} />
  if (tool !== MAINTENANCE) return <span className={seatClass({ type: tool })} />
  return (
    <span className={seatClass({ taken: true })}>
      <WrenchIcon className="size-3" />
    </span>
  )
}

interface SeatGridProps {
  totalRows: number
  totalColumns: number
  cells: RoomCell[]
  onPaint: (row: number, column: number) => void
  onPaintRow: (row: number) => void
}

function SeatGrid({ totalRows, totalColumns, cells, onPaint, onPaintRow }: SeatGridProps) {
  const [focused, setFocused] = useState(0)
  const rowLabels = new Map(cells.map(({ rowIndex, seat }) => [rowIndex, seat?.rowLabel]))
  const tabStop = cells.find(({ cell }) => cell === focused) ?? cells[0]

  return (
    <RoomFrame
      totalRows={totalRows}
      totalColumns={totalColumns}
      left="32px"
      className="select-none"
      // Nút tô cả hàng nằm cùng lưới
      onKeyDown={(event) => {
        if ((event.target as HTMLElement).dataset.cell) moveFocus(event, cells, tabStop, 'cell')
      }}
    >
      {Array.from({ length: totalRows }, (_, row) => (
        <button
          key={row}
          type="button"
          className="sticky left-0 z-1 bg-background text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          style={{ gridRow: row + 1, gridColumn: 1 }}
          aria-label={`Tô cả hàng ${rowLabels.get(row) ?? row + 1}`}
          title="Tô cả hàng"
          onClick={() => onPaintRow(row)}
        >
          {rowLabels.get(row) ?? '+'}
        </button>
      ))}
      {cells.map(({ cell, rowIndex, columnIndex, seat }) => (
        <button
          key={cell}
          type="button"
          className={cn(
            seat ? seatClass({ type: seat.type, taken: seat.status !== 'AVAILABLE' }) : EMPTY_CELL,
            'transition-[filter] hover:brightness-125',
          )}
          style={{ gridRow: rowIndex + 1, gridColumn: `${columnIndex + 2} / span ${seatSpan(seat?.type)}` }}
          aria-label={cellLabel(rowIndex, columnIndex, seat)}
          data-cell={cell}
          tabIndex={cell === tabStop.cell ? 0 : -1}
          onFocus={() => setFocused(cell)}
          onClick={() => onPaint(rowIndex, columnIndex)}
          // Kéo chuột để tô nhiều ô
          onPointerDown={(event) => event.pointerType === 'mouse' && event.button === 0 && onPaint(rowIndex, columnIndex)}
          onPointerEnter={(event) => event.pointerType === 'mouse' && event.buttons === 1 && onPaint(rowIndex, columnIndex)}
        >
          {seat && (seat.status === 'AVAILABLE' ? seat.seatNumber : <WrenchIcon className="size-4" />)}
        </button>
      ))}
    </RoomFrame>
  )
}

function cellLabel(row: number, column: number, seat: RoomCell['seat']) {
  if (!seat) return `Ô trống hàng ${row + 1}, cột ${column + 1}`
  const parts = [`Ghế ${seat.rowLabel}${seat.seatNumber}`, SEAT_TYPES[seat.type].label]
  if (seat.status !== 'AVAILABLE') parts.push('đang bảo trì')
  return parts.join(', ')
}
