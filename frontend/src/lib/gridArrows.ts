const ARROWS = {
  ArrowLeft: { rows: 0, columns: -1 },
  ArrowRight: { rows: 0, columns: 1 },
  ArrowUp: { rows: -1, columns: 0 },
  ArrowDown: { rows: 1, columns: 0 },
}

function nextCell(cells, from, { rows, columns }) {
  const distance = (cell) =>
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
export function moveFocus(event, cells, from, idKey) {
  const direction = ARROWS[event.key]
  if (!direction) return
  event.preventDefault()
  const next = nextCell(cells, from, direction)
  if (next) event.currentTarget.querySelector(`[data-cell="${next[idKey]}"]`).focus()
}
