const moneyFormat = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })

export function formatMoney(amount: number) {
  return moneyFormat.format(amount)
}

const numberFormat = new Intl.NumberFormat('vi-VN')

export const formatNumber = (value: number) => numberFormat.format(value)

export function formatDuration(minutes: number) {
  return `${minutes} phút`
}

export const toOptions = (labels: Record<string, string>) => Object.entries(labels).map(([value, label]) => ({ value, label }))
