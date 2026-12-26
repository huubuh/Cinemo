import { queryOptions } from '@tanstack/react-query'
import { apiGet } from '../../lib/apiClient.ts'
import { queryClient } from '../../lib/queryClient.ts'
import type { Cinema, SaleProduct } from './types.ts'

export const cinemasQuery = queryOptions({
  queryKey: ['cinemas'],
  queryFn: ({ signal }) => apiGet<Cinema[]>('/cinemas', { signal }),
})

export const cinemaQuery = (id: string) =>
  queryOptions({
    initialData: () => queryClient.getQueryData(cinemasQuery.queryKey)?.find((cinema) => cinema.id === id),
    initialDataUpdatedAt: () => queryClient.getQueryState(cinemasQuery.queryKey)?.dataUpdatedAt,
    queryKey: ['cinema', id],
    queryFn: ({ signal }) => apiGet<Cinema>(`/cinemas/${encodeURIComponent(id)}`, { signal }),
  })

export const SALE_PRODUCTS_KEY = 'sale-products'

export const saleProductsQuery = (cinemaId: string) =>
  queryOptions({
    queryKey: [SALE_PRODUCTS_KEY, cinemaId],
    queryFn: ({ signal }) => apiGet<SaleProduct[]>(`/cinemas/${cinemaId}/products`, { signal }),
    staleTime: 5_000,
  })
