const moneyFormat = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })

export function formatMoney(amount) {
  return moneyFormat.format(amount)
}

export function formatDuration(minutes) {
  return `${minutes} phút`
}
