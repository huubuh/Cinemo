import type { Shift } from './types.ts'

// null khi chưa đóng ca
export function cashDifference({ closingCash, expectedCash }: Shift) {
  if (closingCash === null) return null
  const difference = closingCash - expectedCash
  const label = difference === 0 ? 'Chênh lệch' : difference < 0 ? 'Thiếu' : 'Thừa'
  return { label, amount: Math.abs(difference) }
}
