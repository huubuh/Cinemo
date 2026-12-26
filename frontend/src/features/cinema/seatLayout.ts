import { seatSpan } from './roomTypes.ts'
import type { LayoutSeat, SeatType } from './types.ts'

export const MAX_ROWS = 26
export const MAX_COLUMNS = 50

export const MAINTENANCE = 'MAINTENANCE'
export const AISLE = 'AISLE'

const COUPLE = 'COUPLE'

type Seat = Pick<LayoutSeat, 'type' | 'status'>

// Khóa là số thứ tự ô
type Seats = Map<number, Seat>

export type Tool = SeatType | typeof MAINTENANCE | typeof AISLE

export interface RoomCell {
  cell: number
  rowIndex: number
  columnIndex: number
  seat?: Seat & { rowLabel: string; seatNumber: number }
}

const cellOf = (row: number, column: number) => row * MAX_COLUMNS + column

const newSeat = (type: SeatType): Seat => ({ type, status: 'AVAILABLE' })

export const NEW_LAYOUT = {
  totalRows: 8,
  totalColumns: 12,
  seats: Array.from({ length: 8 * 12 }, (_, index) => ({
    rowIndex: Math.floor(index / 12),
    columnIndex: index % 12,
    ...newSeat('STANDARD'),
  })),
}

export const toSeats = (layoutSeats: LayoutSeat[]): Seats =>
  new Map(layoutSeats.map(({ rowIndex, columnIndex, type, status }) => [cellOf(rowIndex, columnIndex), { type, status }]))

// Có thể là nửa phải ghế đôi
function seatCell(seats: Seats, row: number, column: number) {
  const cell = cellOf(row, column)
  return column > 0 && !seats.has(cell) && seats.get(cell - 1)?.type === COUPLE ? cell - 1 : cell
}

export function paint(seats: Seats, row: number, column: number, tool: Tool, totalColumns: number): Seats {
  const cell = seatCell(seats, row, column)
  const seat = seats.get(cell)
  const current = seat?.status === 'AVAILABLE' ? seat.type : seat?.status
  // Map cũ nghĩa là chưa sửa
  if (current === tool) return seats

  const next = new Map(seats)
  if (tool === MAINTENANCE) return seat ? next.set(cell, { ...seat, status: MAINTENANCE }) : seats
  if (tool === AISLE) return next.delete(cell) ? next : seats
  if (tool === COUPLE && seat?.type !== COUPLE) {
    if (column + 1 >= totalColumns) return seats
    next.delete(cell + 1)
  }
  next.set(cell, newSeat(tool))
  if (tool !== COUPLE && seat?.type === COUPLE) next.set(cell + 1, newSeat(tool))
  return next
}

// Không tô đè lối đi có sẵn
export function paintRow(seats: Seats, row: number, tool: Tool, totalColumns: number) {
  const columns = Array.from({ length: totalColumns }, (_, column) => column)
  const used = columns.filter((column) => seats.has(seatCell(seats, row, column)))
  return (used.length > 0 ? used : columns).reduce(
    (current, column) => paint(current, row, column, tool, totalColumns),
    seats,
  )
}

// Đánh nhãn ghế giống backend
export function cellsInRoom(seats: Seats, totalRows: number, totalColumns: number) {
  const cells: RoomCell[] = []
  let rowCount = 0
  for (let rowIndex = 0; rowIndex < totalRows; rowIndex++) {
    let seatNumber = 0
    for (let columnIndex = 0; columnIndex < totalColumns; columnIndex++) {
      const cell = cellOf(rowIndex, columnIndex)
      const seat = seats.get(cell)
      if (!seat || columnIndex + seatSpan(seat.type) > totalColumns) {
        cells.push({ cell, rowIndex, columnIndex })
        continue
      }
      if (seatNumber === 0) rowCount++
      seatNumber++
      const rowLabel = String.fromCharCode(64 + rowCount)
      cells.push({ cell, rowIndex, columnIndex, seat: { ...seat, rowLabel, seatNumber } })
      columnIndex += seatSpan(seat.type) - 1
    }
  }
  return cells
}
