import { adminPatch, adminPut, adminQuery, adminSave } from '../../lib/adminApi.ts'
import type { Product, ProductType, Stock } from './types.ts'

export const PRODUCT_TYPES: Record<ProductType, string> = { POPCORN: 'Bắp', DRINK: 'Nước', COMBO: 'Combo', OTHER: 'Khác' }

export const SALE_STATUSES = { true: 'Đang bán', false: 'Ngừng bán' }

export const saleStatus = (active: boolean) => (active ? SALE_STATUSES.true : SALE_STATUSES.false)

export const productsQuery = adminQuery<Product[]>('/admin/products')

export interface ProductValues {
  name: string
  description: string
  type: ProductType
  price: number | ''
  imageUrl: string
  version?: number
}

export const saveProduct = (id: string | undefined, values: ProductValues) =>
  adminSave<Product>('/admin/products', id, values)

export const toggleProduct = ({ id, version, active }: Product) =>
  adminPatch<Product>(`/admin/products/${id}/status`, { active: !active, version })

const stockPath = (cinemaId: string) => `/admin/cinemas/${encodeURIComponent(cinemaId)}/products`

export const stockQuery = (cinemaId: string) => adminQuery<Stock[]>(stockPath(cinemaId))

interface StockValues {
  stockQuantity: number | ''
  active: boolean
  version?: number
}

export const saveStock = (cinemaId: string, productId: string, values: StockValues) =>
  adminPut<Stock>(`${stockPath(cinemaId)}/${productId}`, values, stockPath(cinemaId))
