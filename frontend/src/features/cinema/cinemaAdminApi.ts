import { queryOptions } from '@tanstack/react-query'
import { adminPatch, adminPost, adminPut, adminQuery, adminSave, SNAPSHOT } from '../../lib/adminApi.ts'
import { queryClient } from '../../lib/queryClient.ts'

export const ROOM_STATUSES = {
  AVAILABLE: 'Hoạt động',
  CLEANING: 'Đang dọn',
  MAINTENANCE: 'Bảo trì',
  CLOSED: 'Đóng cửa',
}

export const adminCinemasQuery = adminQuery('/admin/cinemas')

export const adminCinemaQuery = (id) =>
  queryOptions({
    initialData: () => queryClient.getQueryData(adminCinemasQuery.queryKey)?.find((cinema) => cinema.id === id),
    initialDataUpdatedAt: () => queryClient.getQueryState(adminCinemasQuery.queryKey)?.dataUpdatedAt,
    ...adminQuery(`/admin/cinemas/${encodeURIComponent(id)}`),
  })

export const adminRoomsQuery = (cinemaId) => adminQuery(`/admin/cinemas/${encodeURIComponent(cinemaId)}/rooms`)

export const adminLayoutQuery = (roomId) =>
  queryOptions({ ...adminQuery(`/admin/rooms/${encodeURIComponent(roomId)}/layout`), ...SNAPSHOT })

export const saveCinema = (id, values) => adminSave('/cinemas', id, values)

export const toggleCinema = ({ id, version, active }) =>
  adminPatch(`/cinemas/${id}/status`, { active: !active, version })

export const saveRoom = ({ id, cinemaId }, values) =>
  id ? adminPut(`/rooms/${id}`, values) : adminPost(`/cinemas/${cinemaId}/rooms`, values)

export const saveLayout = (roomId, values) => adminPut(`/rooms/${roomId}/layout`, values)
