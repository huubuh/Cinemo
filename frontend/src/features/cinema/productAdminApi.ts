import { adminPatch, adminPut, adminQuery, adminSave } from '../../lib/adminApi.ts'

export const PRODUCT_TYPES = { POPCORN: 'Bắp', DRINK: 'Nước', COMBO: 'Combo', OTHER: 'Khác' }

export const SALE_STATUSES = { true: 'Đang bán', false: 'Ngừng bán' }

export const productsQuery = adminQuery('/admin/products')

export const saveProduct = (id, values) => adminSave('/admin/products', id, values)

export const toggleProduct = ({ id, version, active }) =>
  adminPatch(`/admin/products/${id}/status`, { active: !active, version })

const stockPath = (cinemaId) => `/admin/cinemas/${encodeURIComponent(cinemaId)}/products`

export const stockQuery = (cinemaId) => adminQuery(stockPath(cinemaId))

export const saveStock = (cinemaId, productId, values) =>
  adminPut(`${stockPath(cinemaId)}/${productId}`, values, stockPath(cinemaId))
