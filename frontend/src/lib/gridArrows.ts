import type { KeyboardEvent } from 'react'

interface Cell {
  rowIndex: number
  columnIndex: number
}

const ARROWS: Record<string, { rows: number; columns: number }> = {
  ArrowLeft: { rows: 0, columns: -1 },
  ArrowRight: { rows: 0, columns: 1 },
  ArrowUp: { rows: -1, columns: 0 },
  ArrowDown: { rows: 1, columns: 0 },
}

function nextCell<T extends Cell>(cells: T[], from: T, { rows, columns }: { rows: number; columns: number }) {
  const distance = (cell: T) =>
    Math.abs(cell.rowIndex - from.rowIndex) * 100 + Math.abs(cell.columnIndex - from.columnIndex)
  return cells
    .filter((cell) =>
      rows === 0
        ? cell.rowIndex === from.rowIndex && (cell.columnIndex - from.columnIndex) * columns > 0
        : (cell.rowIndex - from.rowIndex) * rows > 0,
    )
    .sort((a, b) => distance(a) - distance(b))[0]
}

// data-cell của mỗi ô là ô[idKey]
export function moveFocus<T extends Cell>(event: KeyboardEvent, cells: T[], from: T, idKey: keyof T) {
  const direction = ARROWS[event.key]
  if (!direction) return
  event.preventDefault()
  const next = nextCell(cells, from, direction)
  if (next) event.currentTarget.querySelector<HTMLElement>(`[data-cell="${next[idKey]}"]`)?.focus()
}
