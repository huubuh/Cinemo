import { Building2Icon, CalendarDaysIcon, ClockIcon, FilmIcon, GiftIcon, MegaphoneIcon, PopcornIcon, ReceiptTextIcon, StarIcon, TagsIcon, Undo2Icon, TicketPercentIcon, UsersIcon } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import SideLayout, { type SideLink } from '../SideLayout.tsx'

const SHOWTIMES = '/admin/showtimes'

const LINKS: SideLink[] = [
  ['/admin/movies', 'Phim', FilmIcon],
  ['/admin/categories', 'Thể loại', TagsIcon],
  ['/admin/cinemas', 'Rạp', Building2Icon],
  [SHOWTIMES, 'Suất chiếu', CalendarDaysIcon],
  ['/admin/bookings', 'Đơn đặt vé', ReceiptTextIcon],
  ['/admin/products', 'Bắp nước', PopcornIcon],
  ['/admin/refunds', 'Hoàn tiền', Undo2Icon],
  ['/admin/shifts', 'Ca làm', ClockIcon],
  ['/admin/promotions', 'Ưu đãi', MegaphoneIcon],
  ['/admin/coupons', 'Mã giảm giá', TicketPercentIcon],
  ['/admin/gifts', 'Quà đổi điểm', GiftIcon],
  ['/admin/reviews', 'Đánh giá', StarIcon],
  ['/admin/accounts', 'Tài khoản', UsersIcon],
]

export default function AdminLayout() {
  const { pathname, search } = useLocation()
  // Nhớ rạp và ngày đang xem
  const [showtimesSearch, setShowtimesSearch] = useState('')
  if (pathname === SHOWTIMES && search !== showtimesSearch) setShowtimesSearch(search)
  const links = LINKS.map(([to, name, icon]): SideLink => [to === SHOWTIMES ? to + showtimesSearch : to, name, icon])

  return <SideLayout home="/admin" label="Menu quản trị" links={links} />
}
