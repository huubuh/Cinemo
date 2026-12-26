import { queryOptions } from '@tanstack/react-query'
import { adminPatch, adminPost, adminPut, adminQuery, adminSave, SNAPSHOT } from '../../lib/adminApi.ts'
import { queryClient } from '../../lib/queryClient.ts'
import type { Cinema, LayoutSeat, Room, RoomLayout, RoomStatus, ScreenType } from './types.ts'

export const ROOM_STATUSES: Record<RoomStatus, string> = {
  AVAILABLE: 'Hoạt động',
  CLEANING: 'Đang dọn',
  MAINTENANCE: 'Bảo trì',
  CLOSED: 'Đóng cửa',
}

export const adminCinemasQuery = adminQuery<Cinema[]>('/admin/cinemas')

export const adminCinemaQuery = (id: string) =>
  queryOptions({
    initialData: () => queryClient.getQueryData(adminCinemasQuery.queryKey)?.find((cinema) => cinema.id === id),
    initialDataUpdatedAt: () => queryClient.getQueryState(adminCinemasQuery.queryKey)?.dataUpdatedAt,
    ...adminQuery<Cinema>(`/admin/cinemas/${encodeURIComponent(id)}`),
  })

export const adminRoomsQuery = (cinemaId: string) =>
  adminQuery<Room[]>(`/admin/cinemas/${encodeURIComponent(cinemaId)}/rooms`)

export const adminLayoutQuery = (roomId: string) =>
  queryOptions({ ...adminQuery<RoomLayout>(`/admin/rooms/${encodeURIComponent(roomId)}/layout`), ...SNAPSHOT })

export interface CinemaValues {
  name: string
  city: string
  address: string
  phone: string
  version?: number
}

export const saveCinema = (id: string | undefined, values: CinemaValues) =>
  adminSave<Cinema>('/cinemas', id, values)

export const toggleCinema = ({ id, version, active }: Cinema) =>
  adminPatch<Cinema>(`/cinemas/${id}/status`, { active: !active, version })

export interface RoomValues {
  name: string
  screenType: ScreenType
  status?: RoomStatus
  version?: number
}

export const saveRoom = ({ id, cinemaId }: Partial<Room>, values: RoomValues) =>
  id ? adminPut<Room>(`/rooms/${id}`, values) : adminPost<Room>(`/cinemas/${cinemaId}/rooms`, values)

interface LayoutValues {
  totalRows: number
  totalColumns: number
  seats: LayoutSeat[]
  version: number
}

export const saveLayout = (roomId: string, values: LayoutValues) =>
  adminPut<RoomLayout>(`/rooms/${roomId}/layout`, values)
